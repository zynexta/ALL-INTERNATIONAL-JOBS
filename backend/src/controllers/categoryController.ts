import { Request, Response } from 'express';
import { Category } from '../models/Category';
import { Job } from '../models/Job';
import { ApiError, sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { generateUniqueSlug } from '../utils/slugify';
import { deleteStoredImageByUrl } from '../services/storageService';

const getActiveJobCountsByCategory = async () => {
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
    {
      $project: {
        allCats: {
          $setUnion: [
            { $cond: [{ $ifNull: ['$category', false] }, ['$category'], []] },
            { $ifNull: ['$categories', []] },
          ],
        },
      },
    },
    { $unwind: '$allCats' },
    { $group: { _id: '$allCats', count: { $sum: 1 } } },
  ]);

  const map = new Map<string, number>();
  counts.forEach((c) => {
    map.set(String(c._id), c.count);
  });
  return map;
};

// PUBLIC: GET /api/categories
export const getPublicCategories = asyncHandler(async (_req: Request, res: Response) => {
  const [categories, countMap] = await Promise.all([
    Category.find({ isActive: true }).sort({ displayOrder: 1, name: 1 }).lean(),
    getActiveJobCountsByCategory(),
  ]);

  const enriched = categories.map((cat) => ({
    ...cat,
    jobCount: countMap.get(String(cat._id)) || 0,
  }));

  sendSuccess(res, enriched, 'Categories fetched successfully');
});

// PUBLIC: GET /api/categories/:slug
export const getPublicCategoryBySlug = asyncHandler(async (req: Request, res: Response) => {
  const category = await Category.findOne({
    slug: String(req.params.slug).toLowerCase(),
    isActive: true,
  }).lean();

  if (!category) {
    throw new ApiError(404, 'Category not found');
  }

  const startOfToday = new Date();
  startOfToday.setUTCHours(0, 0, 0, 0);

  const jobs = await Job.find({
    $and: [
      { $or: [{ category: category._id }, { categories: category._id }] },
      {
        $or: [
          { applicationDeadline: { $exists: false } },
          { applicationDeadline: null },
          { applicationDeadline: { $gte: startOfToday } },
        ],
      },
    ],
    status: 'published',
  })
    .populate('country', 'name slug flag isoCode flagImage')
    .populate('category', 'name slug icon')
    .populate('categories', 'name slug icon')
    .sort({ publishedAt: -1, createdAt: -1 })
    .lean();

  sendSuccess(
    res,
    {
      category: {
        ...category,
        jobCount: jobs.length,
      },
      jobs,
    },
    'Category details fetched successfully'
  );
});

// ADMIN: GET /api/admin/categories
export const getAdminCategories = asyncHandler(async (_req: Request, res: Response) => {
  const [categories, totalJobsPerCategory] = await Promise.all([
    Category.find().sort({ displayOrder: 1, name: 1 }).lean(),
    Job.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
  ]);

  const countMap = new Map<string, number>();
  totalJobsPerCategory.forEach((c) => countMap.set(String(c._id), c.count));

  const enriched = categories.map((cat) => ({
    ...cat,
    totalJobs: countMap.get(String(cat._id)) || 0,
  }));

  sendSuccess(res, enriched, 'Admin categories fetched');
});

// ADMIN: POST /api/admin/categories
export const createCategory = asyncHandler(async (req: Request, res: Response) => {
  const data = req.body;
  const slug = await generateUniqueSlug(Category, data.slug || data.name);
  const category = await Category.create({ ...data, slug });
  sendSuccess(res, category, 'Category created successfully', 201);
});

// ADMIN: PUT /api/admin/categories/:id
export const updateCategory = asyncHandler(async (req: Request, res: Response) => {
  const id = String(req.params.id);
  const existing = await Category.findById(id);
  if (!existing) {
    throw new ApiError(404, 'Category not found');
  }

  const data = { ...req.body };
  if (data.slug && data.slug !== existing.slug) {
    data.slug = await generateUniqueSlug(Category, data.slug, id);
  }

  const updated = await Category.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (data.image !== undefined && existing.image && data.image !== existing.image) {
    await deleteStoredImageByUrl(existing.image);
  }

  sendSuccess(res, updated, 'Category updated successfully');
});

// ADMIN: DELETE /api/admin/categories/:id
export const deleteCategory = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const linkedJobsCount = await Job.countDocuments({
    $or: [{ category: id }, { categories: id }],
  });

  if (linkedJobsCount > 0) {
    throw new ApiError(
      409,
      `Cannot delete category because ${linkedJobsCount} job(s) are linked to it. Reassign or delete those jobs first, or disable this category instead.`
    );
  }

  const deleted = await Category.findByIdAndDelete(id);
  if (!deleted) {
    throw new ApiError(404, 'Category not found');
  }

  await deleteStoredImageByUrl(deleted.image);

  sendSuccess(res, null, 'Category deleted successfully');
});

