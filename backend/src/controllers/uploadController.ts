import { Request, Response } from 'express';
import { MediaAsset } from '../models/MediaAsset';
import {
  deleteStoredImage,
  deleteStoredImageByUrl,
  uploadImageBuffer,
} from '../services/storageService';
import { ApiError, sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

// ADMIN: POST /api/admin/upload
export const uploadImage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    throw new ApiError(400, 'Please select an image file to upload.');
  }

  const uploaded = await uploadImageBuffer(req.file);

  const asset = await MediaAsset.create({
    url: uploaded.url,
    publicId: uploaded.publicId,
    provider: uploaded.provider,
    originalName: req.file.originalname,
    mimeType: req.file.mimetype,
    size: req.file.size,
  });

  sendSuccess(
    res,
    {
      id: asset._id,
      url: asset.url,
      publicId: asset.publicId,
      provider: asset.provider,
    },
    'Image uploaded successfully',
    201
  );
});

// ADMIN: DELETE /api/admin/upload/:id
export const deleteUploadedImage = asyncHandler(async (req: Request, res: Response) => {
  const asset = await MediaAsset.findById(req.params.id);
  if (!asset) {
    throw new ApiError(404, 'Media asset not found');
  }

  await deleteStoredImage(asset.publicId, asset.provider);
  await asset.deleteOne();

  sendSuccess(res, null, 'Image deleted successfully');
});

// ADMIN: POST /api/admin/upload/delete-by-url
export const deleteUploadedImageByUrl = asyncHandler(async (req: Request, res: Response) => {
  const { url } = req.body as { url?: string };
  if (!url) {
    throw new ApiError(400, 'Image URL is required');
  }

  await deleteStoredImageByUrl(url);
  sendSuccess(res, null, 'Image removed from storage');
});

