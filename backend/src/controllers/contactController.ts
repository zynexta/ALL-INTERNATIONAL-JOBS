import { Request, Response } from 'express';
import { ContactMessage } from '../models/ContactMessage';
import { ApiError, sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

// PUBLIC: POST /api/contact
export const submitContactMessage = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, phone, subject, message } = req.body;

  const created = await ContactMessage.create({
    name,
    email,
    phone,
    subject,
    message,
    status: 'unread',
  });

  sendSuccess(
    res,
    { id: created._id, createdAt: created.createdAt },
    'Your message has been sent successfully. Our recruitment team will contact you shortly.',
    201
  );
});

// ADMIN: GET /api/admin/contact
export const getAdminContactMessages = asyncHandler(async (req: Request, res: Response) => {
  const page = Math.max(1, parseInt(String(req.query.page || '1'), 10));
  const limit = Math.min(100, Math.max(1, parseInt(String(req.query.limit || '20'), 10)));
  const status = String(req.query.status || '').trim();
  const search = String(req.query.search || '').trim();

  const filter: Record<string, unknown> = {};
  if (status) filter.status = status;
  if (search) {
    const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: regex }, { email: regex }, { phone: regex }, { subject: regex }];
  }

  const skip = (page - 1) * limit;
  const [messages, total] = await Promise.all([
    ContactMessage.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    ContactMessage.countDocuments(filter),
  ]);

  sendSuccess(res, messages, 'Contact messages fetched', 200, {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  });
});

// ADMIN: GET /api/admin/contact/:id
export const getAdminContactById = asyncHandler(async (req: Request, res: Response) => {
  const message = await ContactMessage.findById(req.params.id).lean();
  if (!message) {
    throw new ApiError(404, 'Contact message not found');
  }
  sendSuccess(res, message, 'Contact message fetched');
});

// ADMIN: PATCH /api/admin/contact/:id/status
export const updateContactStatus = asyncHandler(async (req: Request, res: Response) => {
  const message = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true }
  );

  if (!message) {
    throw new ApiError(404, 'Contact message not found');
  }

  sendSuccess(res, message, `Message marked as ${req.body.status}`);
});

// ADMIN: DELETE /api/admin/contact/:id
export const deleteContactMessage = asyncHandler(async (req: Request, res: Response) => {
  const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new ApiError(404, 'Contact message not found');
  }
  sendSuccess(res, null, 'Contact message deleted');
});

