import { Request, Response } from 'express';
import { Country } from '../models/Country';
import { Job } from '../models/Job';
import { ApiError, sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { generateUniqueSlug } from '../utils/slugify';
import { deleteStoredImageByUrl } from '../services/storageService';

const getActiveJobCountsByCountry = async () => {
  const startOfToday = new Date();
  startOfToday.setUTCHours(0, 0, 0, 0);
  const counts = await Job.aggregate([
    {
      $match: {
        status: 'published',
        $or: [
          { applicationDeadline: { $exists: false } },
          { applicationDeadline: null },
          { applicationDeadline: { $gte: startOfToday } },
        ],
      },
    },
    { $group: { _id: '$country', count: { $sum: 1 } } },
  ]);

  const map = new Map<string, number>();
  counts.forEach((c) => {
    map.set(String(c._id), c.count);
  });
  return map;
};

// PUBLIC: GET /api/countries
export const getPublicCountries = asyncHandler(async (_req: Request, res: Response) => {
  const [countries, countMap] = await Promise.all([
    Country.find({ isActive: true }).sort({ displayOrder: 1, name: 1 }).lean(),
    getActiveJobCountsByCountry(),
  ]);

  const enriched = countries.map((country) => ({
    ...country,
    jobCount: countMap.get(String(country._id)) || 0,
  }));

  sendSuccess(res, enriched, 'Countries fetched successfully');
});

// PUBLIC: GET /api/countries/:slug
export const getPublicCountryBySlug = asyncHandler(async (req: Request, res: Response) => {
  const country = await Country.findOne({
    slug: String(req.params.slug).toLowerCase(),
    isActive: true,
  }).lean();

  if (!country) {
    throw new ApiError(404, 'Country not found');
  }

  const startOfToday = new Date();
  startOfToday.setUTCHours(0, 0, 0, 0);

  const jobs = await Job.find({
    country: country._id,
    status: 'published',
    $or: [
      { applicationDeadline: { $exists: false } },
      { applicationDeadline: null },
      { applicationDeadline: { $gte: startOfToday } },
    ],
  })
    .populate('country', 'name slug flag isoCode flagImage')
    .populate('category', 'name slug icon')
    .populate('categories', 'name slug icon')
    .sort({ publishedAt: -1, createdAt: -1 })
    .lean();

  sendSuccess(
    res,
    {
      country: {
        ...country,
        jobCount: jobs.length,
      },
      jobs,
    },
    'Country details fetched successfully'
  );
});

// ADMIN: GET /api/admin/countries
export const getAdminCountries = asyncHandler(async (_req: Request, res: Response) => {
  const [countries, totalJobsPerCountry] = await Promise.all([
    Country.find().sort({ displayOrder: 1, name: 1 }).lean(),
    Job.aggregate([{ $group: { _id: '$country', count: { $sum: 1 } } }]),
  ]);

  const countMap = new Map<string, number>();
  totalJobsPerCountry.forEach((c) => countMap.set(String(c._id), c.count));

  const enriched = countries.map((c) => ({
    ...c,
    totalJobs: countMap.get(String(c._id)) || 0,
  }));

  sendSuccess(res, enriched, 'Admin countries fetched');
});

// ADMIN: POST /api/admin/countries
export const createCountry = asyncHandler(async (req: Request, res: Response) => {
  const data = req.body;
  const slug = await generateUniqueSlug(Country, data.slug || data.name);
  const country = await Country.create({ ...data, slug });
  sendSuccess(res, country, 'Country created successfully', 201);
});

// ADMIN: PUT /api/admin/countries/:id
export const updateCountry = asyncHandler(async (req: Request, res: Response) => {
  const id = String(req.params.id);
  const existing = await Country.findById(id);
  if (!existing) {
    throw new ApiError(404, 'Country not found');
  }

  const data = { ...req.body };
  if (data.slug && data.slug !== existing.slug) {
    data.slug = await generateUniqueSlug(Country, data.slug, id);
  }

  const updated = await Country.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (data.image !== undefined && existing.image && data.image !== existing.image) {
    await deleteStoredImageByUrl(existing.image);
  }
  if (data.flagImage !== undefined && existing.flagImage && data.flagImage !== existing.flagImage) {
    await deleteStoredImageByUrl(existing.flagImage);
  }

  sendSuccess(res, updated, 'Country updated successfully');
});

// ADMIN: DELETE /api/admin/countries/:id
export const deleteCountry = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const linkedJobsCount = await Job.countDocuments({ country: id });

  if (linkedJobsCount > 0) {
    throw new ApiError(
      409,
      `Cannot delete country because ${linkedJobsCount} job(s) are linked to it. Reassign or delete those jobs first, or disable this country instead.`
    );
  }

  const deleted = await Country.findByIdAndDelete(id);
  if (!deleted) {
    throw new ApiError(404, 'Country not found');
  }

  await Promise.all([
    deleteStoredImageByUrl(deleted.image),
    deleteStoredImageByUrl(deleted.flagImage),
  ]);

  sendSuccess(res, null, 'Country deleted successfully');
});

