import mongoose, { Document, Schema } from 'mongoose';

export interface ICountry extends Document {
  name: string;
  slug: string;
  flag: string;
  isoCode?: string;
  flagImage?: string;
  image: string;
  description: string;
  isActive: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const countrySchema = new Schema<ICountry>(
  {
    name: {
      type: String,
      required: [true, 'Country name is required'],
      trim: true,
      maxlength: 100,
    },
    slug: {
      type: String,
      required: [true, 'Country slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    flag: {
      type: String,
      default: '🌍',
      trim: true,
    },
    isoCode: {
      type: String,
      default: '',
      lowercase: true,
      trim: true,
      maxlength: 10,
    },
    flagImage: {
      type: String,
      default: '',
      trim: true,
    },
    image: {
      type: String,
      default: '',
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxlength: 1000,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Country = mongoose.model<ICountry>('Country', countrySchema);

