import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import mongoose from 'mongoose';
import { env } from '../config/env';
import { MediaAsset } from '../models/MediaAsset';

export interface UploadedImageResult {
  url: string;
  publicId: string;
  provider: 'cloudinary' | 'local';
}

export const isCloudinaryConfigured = (): boolean => {
  return (
    env.storageProvider === 'cloudinary' &&
    Boolean(env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret)
  );
};

if (isCloudinaryConfigured()) {
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
  });
}

const applyCloudinaryOptimization = (secureUrl: string): string => {
  if (!secureUrl.includes('res.cloudinary.com/') || !secureUrl.includes('/upload/')) {
    return secureUrl;
  }
  if (secureUrl.includes('/upload/f_auto') || secureUrl.includes('/upload/q_auto')) {
    return secureUrl;
  }
  return secureUrl.replace('/upload/', '/upload/f_auto,q_auto/');
};

const extractCloudinaryPublicId = (url: string): string | null => {
  if (!url.includes('res.cloudinary.com/') || !url.includes('/upload/')) {
    return null;
  }
  try {
    const parsed = new URL(url);
    const parts = parsed.pathname.split('/upload/');
    if (parts.length < 2) return null;
    let remainder = parts[1];
    // Strip optional transformation segments (e.g. f_auto,q_auto/) and version segment (v123456/)
    const segments = remainder.split('/');
    const filtered = segments.filter((seg, idx) => {
      if (idx === 0 && (seg.includes(',') || /^(f|q|w|h|c|dpr)_/.test(seg))) return false;
      if (/^v\d+$/.test(seg)) return false;
      return true;
    });
    remainder = filtered.join('/');
    // Remove file extension
    return remainder.replace(/\.[^/.]+$/, '') || null;
  } catch {
    return null;
  }
};

export const uploadImageBuffer = async (
  file: Express.Multer.File
): Promise<UploadedImageResult> => {
  if (isCloudinaryConfigured()) {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: env.cloudinary.folder,
          resource_type: 'image',
          use_filename: true,
          unique_filename: true,
          transformation: [{ width: 2000, crop: 'limit', quality: 'auto:good' }],
        },
        (error, result) => {
          if (error || !result) {
            reject(error || new Error('Cloudinary upload failed'));
            return;
          }
          resolve({
            url: applyCloudinaryOptimization(result.secure_url),
            publicId: result.public_id,
            provider: 'cloudinary',
          });
        }
      );
      stream.end(file.buffer);
    });
  }

  // Local disk storage fallback (development / self-hosted)
  const uploadsDir = path.resolve(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const ext = path.extname(file.originalname) || '.png';
  const safeBase = path
    .basename(file.originalname, ext)
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '-')
    .slice(0, 40);
  const uniqueId = `${safeBase}-${crypto.randomBytes(6).toString('hex')}${ext}`;
  const filePath = path.join(uploadsDir, uniqueId);

  await fs.promises.writeFile(filePath, file.buffer);

  return {
    url: `/uploads/${uniqueId}`,
    publicId: uniqueId,
    provider: 'local',
  };
};

export const deleteStoredImage = async (
  publicId: string,
  provider: 'cloudinary' | 'local'
): Promise<void> => {
  if (provider === 'cloudinary' && isCloudinaryConfigured()) {
    await cloudinary.uploader.destroy(publicId, { invalidate: true });
    return;
  }

  const filePath = path.resolve(process.cwd(), 'uploads', path.basename(publicId));
  if (fs.existsSync(filePath)) {
    await fs.promises.unlink(filePath);
  }
};

/**
 * Safely deletes a stored image (Cloudinary or local /uploads/) by its URL
 * and removes any matching MediaAsset record. Static /images/ or /flags/ assets are ignored.
 */
export const deleteStoredImageByUrl = async (url?: string | null): Promise<void> => {
  if (!url || typeof url !== 'string') return;
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith('/images/') || trimmed.startsWith('/flags/')) return;

  try {
    if (mongoose.connection.readyState === 1) {
      const asset = await MediaAsset.findOne({ url: trimmed });
      if (asset) {
        await deleteStoredImage(asset.publicId, asset.provider);
        await asset.deleteOne();
        return;
      }
    }

    const cloudinaryPublicId = extractCloudinaryPublicId(trimmed);
    if (cloudinaryPublicId && isCloudinaryConfigured()) {
      await cloudinary.uploader.destroy(cloudinaryPublicId, { invalidate: true });
      return;
    }

    if (trimmed.startsWith('/uploads/')) {
      const filePath = path.resolve(process.cwd(), 'uploads', path.basename(trimmed));
      if (fs.existsSync(filePath)) {
        await fs.promises.unlink(filePath);
      }
    }
  } catch (err) {
    console.warn('Non-blocking image cleanup warning:', (err as Error).message);
  }
};

