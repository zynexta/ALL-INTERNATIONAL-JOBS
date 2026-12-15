import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { Job } from '../models/Job';
import { Country } from '../models/Country';
import { Category } from '../models/Category';
import { WebsiteSettings } from '../models/WebsiteSettings';
import { ApiError, sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { generateUniqueSlug } from '../utils/slugify';
import { deleteStoredImageByUrl } from '../services/storageService';

const buildPublicEligibilityFilter = async () => {
  const settings = await WebsiteSettings.findOne().lean();
  const showExpired = settings?.showExpiredJobs ?? false;

  const filter: Record<string, unknown> = {
    status: 'published',
  };

  if (!showExpired) {
    const startOfToday = new Date();
    startOfToday.setUTCHours(0, 0, 0, 0);
    filter.$or = [
      { applicationDeadline: { $exists: false } },
      { applicationDeadline: null },
      { applicationDeadline: { $gte: startOfToday } },
    ];
  }

  return filter;
};

const resolveCountryId = async (countryParam: string): Promise<string | null> => {
  if (mongoose.Types.ObjectId.isValid(countryParam)) {
    return countryParam;
  }
  const country = await Country.findOne({ slug: countryParam.toLowerCase() }).select('_id').lean();
  return country ? String(country._id) : null;
};

const resolveCategoryId = async (categoryParam: string): Promise<string | null> => {
  if (mongoose.Types.ObjectId.isValid(categoryParam)) {
    return categoryParam;
  }
  const category = await Category.findOne({ slug: categoryParam.toLowerCase() }).select('_id').lean();
  return category ? String(category._id) : null;
};

// PUBLIC: GET /api/jobs & /api/jobs/search
export const getPublicJobs = asyncHandler(async (req: Request, res: Response) => {
  const page = Math.max(1, parseInt(String(req.query.page || '1'), 10));
  const limit = Math.min(50, Math.max(1, parseInt(String(req.query.limit || '12'), 10)));
  const search = String(req.query.search || '').trim();
  const countryParam = String(req.query.country || '').trim();
  const categoryParam = String(req.query.category || '').trim();
  const jobType = String(req.query.jobType || '').trim();
  const minSalary = req.query.minSalary ? Number(req.query.minSalary) : undefined;
  const featured = req.query.featured === 'true';
  const urgent = req.query.urgent === 'true';
  const freeRecruitment = req.query.freeRecruitment === 'true';

  const filter = await buildPublicEligibilityFilter();

  if (countryParam) {
    const countryId = await resolveCountryId(countryParam);
    if (!countryId) {
      return sendSuccess(res, [], 'Jobs fetched', 200, {
        page,
        limit,
        total: 0,
        totalPages: 0,
      });
    }
    filter.country = countryId;
  }

  if (categoryParam) {
    const categoryId = await resolveCategoryId(categoryParam);
    if (!categoryId) {
      return sendSuccess(res, [], 'Jobs fetched', 200, {
        page,
        limit,
        total: 0,
        totalPages: 0,
      });
    }
    filter.$and = [
      ...(Array.isArray(filter.$and) ? filter.$and : []),
      { $or: [{ category: categoryId }, { categories: categoryId }] },
    ];
  }

  if (jobType) {
    filter.jobType = jobType;
  }

  if (minSalary !== undefined && !Number.isNaN(minSalary)) {
    filter.$and = [
      ...(Array.isArray(filter.$and) ? filter.$and : []),
      {
        $or: [{ salaryMax: { $gte: minSalary } }, { salaryMin: { $gte: minSalary } }],
      },
    ];
  }

  if (featured) filter.isFeatured = true;
  if (urgent) filter.isUrgent = true;
  if (freeRecruitment) filter.isFreeRecruitment = true;

  if (search) {
    const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$and = [
      ...(Array.isArray(filter.$and) ? filter.$and : []),
      {
        $or: [
          { title: regex },
          { jobRoles: regex },
          { companyName: regex },
          { city: regex },
          { shortDescription: regex },
          { description: regex },
        ],
      },
    ];
  }

  const sortBy = String(req.query.sort || 'latest');
  let sortObj: Record<string, 1 | -1> = { publishedAt: -1, createdAt: -1 };
  if (sortBy === 'featured') {
    sortObj = { isFeatured: -1, displayOrder: 1, publishedAt: -1, createdAt: -1 };
  } else if (sortBy === 'salary_high') {
    sortObj = { salaryMax: -1, salaryMin: -1, createdAt: -1 };
  }

  const skip = (page - 1) * limit;
  const [jobs, total] = await Promise.all([
    Job.find(filter)
      .populate('country', 'name slug flag isoCode flagImage')
      .populate('category', 'name slug icon')
      .populate('categories', 'name slug icon')
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .lean(),
    Job.countDocuments(filter),
  ]);

  sendSuccess(res, jobs, 'Jobs fetched successfully', 200, {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  });
});

// PUBLIC: GET /api/jobs/featured
export const getFeaturedJobs = asyncHandler(async (req: Request, res: Response) => {
  const limit = Math.min(20, Math.max(1, parseInt(String(req.query.limit || '6'), 10)));
  const baseFilter = await buildPublicEligibilityFilter();
  const now = new Date();

  const filter = {
    ...baseFilter,
    isFeatured: true,
    $and: [
      {
        $or: [
          { featuredStartDate: { $exists: false } },
          { featuredStartDate: null },
          { featuredStartDate: { $lte: now } },
        ],
      },
      {
        $or: [
          { featuredEndDate: { $exists: false } },
          { featuredEndDate: null },
          { featuredEndDate: { $gte: now } },
        ],
      },
    ],
  };

  const jobs = await Job.find(filter)
    .populate('country', 'name slug flag isoCode flagImage')
    .populate('category', 'name slug icon')
    .populate('categories', 'name slug icon')
    .sort({ displayOrder: 1, publishedAt: -1, createdAt: -1 })
    .limit(limit)
    .lean();

  sendSuccess(res, jobs, 'Featured jobs fetched successfully');
});

// PUBLIC: GET /api/jobs/latest
export const getLatestJobs = asyncHandler(async (req: Request, res: Response) => {
  const limit = Math.min(20, Math.max(1, parseInt(String(req.query.limit || '6'), 10)));
  const filter = await buildPublicEligibilityFilter();

  const jobs = await Job.find(filter)
    .populate('country', 'name slug flag isoCode flagImage')
    .populate('category', 'name slug icon')
    .populate('categories', 'name slug icon')
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(limit)
    .lean();

  sendSuccess(res, jobs, 'Latest jobs fetched successfully');
});

// PUBLIC: GET /api/jobs/:slug
export const getPublicJobBySlug = asyncHandler(async (req: Request, res: Response) => {
  const { slug } = req.params;
  const baseFilter = await buildPublicEligibilityFilter();

  const job = await Job.findOne({ ...baseFilter, slug })
    .populate('country', 'name slug flag isoCode flagImage image')
    .populate('category', 'name slug icon')
    .populate('categories', 'name slug icon')
    .lean();

  if (!job) {
    throw new ApiError(404, 'Job vacancy not found or no longer available');
  }

  const jobCatIds = [
    (job.category as { _id: mongoose.Types.ObjectId })._id,
    ...((job.categories as Array<{ _id: mongoose.Types.ObjectId }>) || []).map((c) => c._id),
  ];

  const relatedJobs = await Job.find({
    ...baseFilter,
    _id: { $ne: job._id },
    $and: [
      {
        $or: [
          { country: (job.country as { _id: mongoose.Types.ObjectId })._id },
          { category: { $in: jobCatIds } },
          { categories: { $in: jobCatIds } },
        ],
      },
    ],
  })
    .populate('country', 'name slug flag isoCode flagImage')
    .populate('category', 'name slug icon')
    .populate('categories', 'name slug icon')
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(4)
    .lean();

  sendSuccess(res, { job, relatedJobs }, 'Job details fetched successfully');
});

// ADMIN: GET /api/admin/jobs
export const getAdminJobs = asyncHandler(async (req: Request, res: Response) => {
  const page = Math.max(1, parseInt(String(req.query.page || '1'), 10));
  const limit = Math.min(100, Math.max(1, parseInt(String(req.query.limit || '15'), 10)));
  const search = String(req.query.search || '').trim();
  const status = String(req.query.status || '').trim();
  const country = String(req.query.country || '').trim();
  const category = String(req.query.category || '').trim();
  const isFeatured = req.query.isFeatured;

  const filter: Record<string, unknown> = {};
  if (status) filter.status = status;
  if (country && mongoose.Types.ObjectId.isValid(country)) filter.country = country;
  if (category && mongoose.Types.ObjectId.isValid(category)) {
    filter.$and = [{ $or: [{ category }, { categories: category }] }];
  }
  if (isFeatured === 'true') filter.isFeatured = true;
  if (isFeatured === 'false') filter.isFeatured = false;

  if (search) {
    const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [
      { title: regex },
      { jobRoles: regex },
      { companyName: regex },
      { city: regex },
      { slug: regex },
    ];
  }

  const skip = (page - 1) * limit;
  const [jobs, total] = await Promise.all([
    Job.find(filter)
      .populate('country', 'name slug flag isoCode flagImage')
      .populate('category', 'name slug icon')
      .populate('categories', 'name slug icon')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Job.countDocuments(filter),
  ]);

  sendSuccess(res, jobs, 'Admin jobs fetched', 200, {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  });
});

// ADMIN: GET /api/admin/jobs/:id
export const getAdminJobById = asyncHandler(async (req: Request, res: Response) => {
  const job = await Job.findById(req.params.id)
    .populate('country', 'name slug flag isoCode flagImage')
    .populate('category', 'name slug icon')
    .populate('categories', 'name slug icon')
    .lean();

  if (!job) {
    throw new ApiError(404, 'Job not found');
  }
  sendSuccess(res, job, 'Job fetched');
});

// ADMIN: POST /api/admin/jobs
export const createJob = asyncHandler(async (req: Request, res: Response) => {
  const data = { ...req.body };
  const countryDoc = await Country.findById(data.country).lean();
  if (!countryDoc) {
    throw new ApiError(400, 'Selected country does not exist');
  }

  const rawCategoryIds: string[] = Array.isArray(data.categories) && data.categories.length > 0
    ? Array.from(new Set(data.categories))
    : data.category
    ? [data.category]
    : [];

  if (rawCategoryIds.length === 0) {
    throw new ApiError(400, 'Please select at least one category');
  }

  const validCatsCount = await Category.countDocuments({ _id: { $in: rawCategoryIds } });
  if (validCatsCount !== rawCategoryIds.length) {
    throw new ApiError(400, 'One or more selected categories do not exist');
  }

  data.categories = rawCategoryIds;
  data.category = rawCategoryIds[0];

  const baseForSlug = data.slug || `${data.title}-${countryDoc.name}`;
  const slug = await generateUniqueSlug(Job, baseForSlug);

  const job = await Job.create({
    ...data,
    slug,
    publishedAt: data.status === 'published' ? new Date() : undefined,
  });

  const populated = await Job.findById(job._id)
    .populate('country', 'name slug flag isoCode flagImage')
    .populate('category', 'name slug icon')
    .populate('categories', 'name slug icon');

  sendSuccess(res, populated, 'Job created successfully', 201);
});

// ADMIN: PUT /api/admin/jobs/:id
export const updateJob = asyncHandler(async (req: Request, res: Response) => {
  const id = String(req.params.id);
  const existing = await Job.findById(id);
  if (!existing) {
    throw new ApiError(404, 'Job not found');
  }

  const data = { ...req.body };

  if (Array.isArray(data.categories) && data.categories.length > 0) {
    data.categories = Array.from(new Set(data.categories));
    data.category = data.categories[0];
  } else if (data.category && !data.categories) {
    data.categories = [data.category];
  }

  if (data.slug && data.slug !== existing.slug) {
    data.slug = await generateUniqueSlug(Job, data.slug, id);
  }

  if (data.status === 'published' && !existing.publishedAt) {
    data.publishedAt = new Date();
  }

  const updated = await Job.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  })
    .populate('country', 'name slug flag isoCode flagImage')
    .populate('category', 'name slug icon')
    .populate('categories', 'name slug icon');

  if (data.posterImage !== undefined && existing.posterImage && data.posterImage !== existing.posterImage) {
    await deleteStoredImageByUrl(existing.posterImage);
  }
  if (
    data.thumbnailImage !== undefined &&
    existing.thumbnailImage &&
    data.thumbnailImage !== existing.thumbnailImage
  ) {
    await deleteStoredImageByUrl(existing.thumbnailImage);
  }

  sendSuccess(res, updated, 'Job updated successfully');
});

// ADMIN: PATCH /api/admin/jobs/:id/status
export const updateJobStatus = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  const job = await Job.findById(id);
  if (!job) {
    throw new ApiError(404, 'Job not found');
  }

  job.status = status;
  if (status === 'published' && !job.publishedAt) {
    job.publishedAt = new Date();
  }
  await job.save();

  sendSuccess(res, job, `Job status updated to ${status}`);
});

// ADMIN: PATCH /api/admin/jobs/:id/featured
export const updateJobFeatured = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { isFeatured, displayOrder, featuredStartDate, featuredEndDate } = req.body;

  const job = await Job.findById(id);
  if (!job) {
    throw new ApiError(404, 'Job not found');
  }

  job.isFeatured = isFeatured;
  if (displayOrder !== undefined) job.displayOrder = displayOrder;
  if (featuredStartDate !== undefined) {
    job.featuredStartDate = featuredStartDate ? new Date(featuredStartDate) : undefined;
  }
  if (featuredEndDate !== undefined) {
    job.featuredEndDate = featuredEndDate ? new Date(featuredEndDate) : undefined;
  }

  await job.save();
  sendSuccess(res, job, 'Featured settings updated');
});

// ADMIN: DELETE /api/admin/jobs/:id
export const deleteJob = asyncHandler(async (req: Request, res: Response) => {
  const job = await Job.findByIdAndDelete(req.params.id);
  if (!job) {
    throw new ApiError(404, 'Job not found');
  }

  await Promise.all([
    deleteStoredImageByUrl(job.posterImage),
    deleteStoredImageByUrl(job.thumbnailImage),
  ]);

  sendSuccess(res, null, 'Job deleted successfully');
});

