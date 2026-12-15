import mongoose, { Document, Schema } from 'mongoose';

export type JobStatus = 'draft' | 'published' | 'expired';

export interface IJobBenefits {
  accommodation?: string;
  food?: string;
  transportation?: string;
  medicalInsurance?: string;
  annualLeave?: string;
  otherBenefits?: string[];
}

export interface IJob extends Document {
  title: string;
  slug: string;
  companyName: string;
  country: mongoose.Types.ObjectId;
  city: string;
  category: mongoose.Types.ObjectId;
  categories: mongoose.Types.ObjectId[];
  jobRoles: string[];
  jobType: string;
  recruitmentType: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency: string;
  salaryPeriod?: 'Monthly' | 'Daily' | 'Hourly';
  salaryDescription?: string;
  shortDescription: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  experience?: string;
  qualification?: string;
  ageMin?: number;
  ageMax?: number;
  ageLimit?: string;
  languageRequirements?: string;
  gender?: string;
  dutyHours?: string;
  vacancies?: number;
  benefits: IJobBenefits;
  whatsappNumber?: string;
  posterImage?: string;
  thumbnailImage?: string;
  status: JobStatus;
  isFeatured: boolean;
  isUrgent: boolean;
  isFreeRecruitment: boolean;
  displayOrder: number;
  featuredStartDate?: Date;
  featuredEndDate?: Date;
  applicationDeadline?: Date;
  seoTitle?: string;
  seoDescription?: string;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const jobSchema = new Schema<IJob>(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
      maxlength: 200,
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    companyName: {
      type: String,
      trim: true,
      default: '',
      maxlength: 150,
    },
    country: {
      type: Schema.Types.ObjectId,
      ref: 'Country',
      required: [true, 'Country is required'],
      index: true,
    },
    city: {
      type: String,
      trim: true,
      default: '',
      maxlength: 100,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required'],
      index: true,
    },
    categories: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Category',
        index: true,
      },
    ],
    jobRoles: {
      type: [String],
      default: [],
    },
    jobType: {
      type: String,
      trim: true,
      default: 'Full-Time',
      enum: ['Full-Time', 'Contract', 'Part-Time', 'Temporary', 'Project-Based'],
    },
    recruitmentType: {
      type: String,
      trim: true,
      default: 'Direct Recruitment',
    },
    salaryMin: {
      type: Number,
      min: 0,
    },
    salaryMax: {
      type: Number,
      min: 0,
    },
    salaryCurrency: {
      type: String,
      trim: true,
      default: 'SAR',
      maxlength: 10,
    },
    salaryPeriod: {
      type: String,
      enum: ['Monthly', 'Daily', 'Hourly'],
      default: 'Monthly',
    },
    salaryDescription: {
      type: String,
      trim: true,
      maxlength: 200,
    },
    shortDescription: {
      type: String,
      trim: true,
      default: '',
      maxlength: 500,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    responsibilities: {
      type: [String],
      default: [],
    },
    requirements: {
      type: [String],
      default: [],
    },
    experience: {
      type: String,
      trim: true,
      maxlength: 200,
    },
    qualification: {
      type: String,
      trim: true,
      maxlength: 200,
    },
    ageMin: {
      type: Number,
      min: 18,
    },
    ageMax: {
      type: Number,
      min: 18,
    },
    ageLimit: {
      type: String,
      trim: true,
      maxlength: 100,
    },
    languageRequirements: {
      type: String,
      trim: true,
      maxlength: 200,
    },
    gender: {
      type: String,
      trim: true,
      maxlength: 50,
    },
    dutyHours: {
      type: String,
      trim: true,
      maxlength: 150,
    },
    vacancies: {
      type: Number,
      min: 1,
    },
    benefits: {
      accommodation: { type: String, trim: true },
      food: { type: String, trim: true },
      transportation: { type: String, trim: true },
      medicalInsurance: { type: String, trim: true },
      annualLeave: { type: String, trim: true },
      otherBenefits: { type: [String], default: [] },
    },
    whatsappNumber: {
      type: String,
      trim: true,
      maxlength: 30,
    },
    posterImage: {
      type: String,
      trim: true,
      default: '',
    },
    thumbnailImage: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'expired'],
      default: 'draft',
      index: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    isUrgent: {
      type: Boolean,
      default: false,
    },
    isFreeRecruitment: {
      type: Boolean,
      default: false,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
    featuredStartDate: {
      type: Date,
    },
    featuredEndDate: {
      type: Date,
    },
    applicationDeadline: {
      type: Date,
      index: true,
    },
    seoTitle: {
      type: String,
      trim: true,
      maxlength: 160,
    },
    seoDescription: {
      type: String,
      trim: true,
      maxlength: 320,
    },
    publishedAt: {
      type: Date,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound and text indexes for efficient public search and filtering
jobSchema.index({ status: 1, createdAt: -1 });
jobSchema.index({ status: 1, isFeatured: 1, displayOrder: 1, createdAt: -1 });
jobSchema.index({
  title: 'text',
  companyName: 'text',
  city: 'text',
  jobRoles: 'text',
  shortDescription: 'text',
  description: 'text',
});

export const Job = mongoose.model<IJob>('Job', jobSchema);

