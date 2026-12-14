import mongoose, { Document, Schema } from 'mongoose';

export interface IMediaAsset extends Document {
  url: string;
  publicId: string;
  provider: 'cloudinary' | 'local';
  originalName: string;
  mimeType: string;
  size: number;
  createdAt: Date;
}

const mediaAssetSchema = new Schema<IMediaAsset>(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, required: true, trim: true, index: true },
    provider: { type: String, enum: ['cloudinary', 'local'], required: true },
    originalName: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
  },
  {
    timestamps: true,
  }
);

export const MediaAsset = mongoose.model<IMediaAsset>('MediaAsset', mediaAssetSchema);

