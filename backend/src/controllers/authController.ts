import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { env } from '../config/env';
import { Admin } from '../models/Admin';
import { AuthRequest } from '../middleware/auth';
import { ApiError, sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

const signToken = (id: string, role: string): string => {
  return jwt.sign({ id, role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'],
  });
};

const getCookieOptions = () => ({
  httpOnly: true,
  secure: env.isProd,
  sameSite: (env.isProd ? 'none' : 'lax') as 'none' | 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email }).select('+passwordHash');
  if (!admin || !admin.isActive) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password');
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const token = signToken(String(admin._id), admin.role);
  res.cookie(env.cookieName, token, getCookieOptions());

  sendSuccess(
    res,
    {
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLoginAt: admin.lastLoginAt,
      },
    },
    'Logged in successfully'
  );
});

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  res.clearCookie(env.cookieName, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
    path: '/',
  });
  sendSuccess(res, null, 'Logged out successfully');
});

export const getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.admin) {
    throw new ApiError(401, 'Not authenticated');
  }

  sendSuccess(res, {
    id: req.admin._id,
    name: req.admin.name,
    email: req.admin.email,
    role: req.admin.role,
    isActive: req.admin.isActive,
    lastLoginAt: req.admin.lastLoginAt,
    createdAt: req.admin.createdAt,
  });
});

export const updateProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.admin) {
    throw new ApiError(401, 'Not authenticated');
  }

  const { name, email } = req.body;
  const existing = await Admin.findOne({
    email,
    _id: { $ne: req.admin._id },
  });
  if (existing) {
    throw new ApiError(409, 'Email is already in use by another admin');
  }

  req.admin.name = name;
  req.admin.email = email;
  await req.admin.save();

  sendSuccess(
    res,
    {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
    },
    'Profile updated successfully'
  );
});

export const changePassword = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.admin) {
    throw new ApiError(401, 'Not authenticated');
  }

  const { currentPassword, newPassword } = req.body;
  const admin = await Admin.findById(req.admin._id).select('+passwordHash');

  if (!admin) {
    throw new ApiError(404, 'Admin not found');
  }

  const isMatch = await admin.comparePassword(currentPassword);
  if (!isMatch) {
    throw new ApiError(400, 'Current password is incorrect');
  }

  const salt = await bcrypt.genSalt(12);
  admin.passwordHash = await bcrypt.hash(newPassword, salt);
  await admin.save();

  sendSuccess(res, null, 'Password updated successfully');
});

