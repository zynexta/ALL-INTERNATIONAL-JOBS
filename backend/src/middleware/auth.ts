import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { Admin, AdminRole, IAdmin } from '../models/Admin';
import { ApiError } from '../utils/apiResponse';

export interface AuthRequest extends Request {
  admin?: IAdmin;
}

interface JwtPayload {
  id: string;
  role: AdminRole;
}

export const authenticateAdmin = async (
  req: AuthRequest,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const cookieToken = req.cookies?.[env.cookieName];
    const authHeader = req.headers.authorization;
    const bearerToken =
      authHeader && authHeader.startsWith('Bearer ')
        ? authHeader.split(' ')[1]
        : undefined;

    const token = cookieToken || bearerToken;

    if (!token) {
      throw new ApiError(401, 'Authentication required. Please log in.');
    }

    const decoded = jwt.verify(token, env.jwtSecret) as JwtPayload;
    const admin = await Admin.findById(decoded.id);

    if (!admin || !admin.isActive) {
      throw new ApiError(401, 'Admin account is inactive or no longer exists.');
    }

    req.admin = admin;
    next();
  } catch (error) {
    if (error instanceof ApiError) {
      next(error);
      return;
    }
    next(new ApiError(401, 'Invalid or expired authentication token.'));
  }
};

export const authorizeRoles = (...roles: AdminRole[]) => {
  return (req: AuthRequest, _res: Response, next: NextFunction): void => {
    if (!req.admin) {
      next(new ApiError(401, 'Authentication required.'));
      return;
    }
    if (!roles.includes(req.admin.role)) {
      next(new ApiError(403, 'You do not have permission to perform this action.'));
      return;
    }
    next();
  };
};

