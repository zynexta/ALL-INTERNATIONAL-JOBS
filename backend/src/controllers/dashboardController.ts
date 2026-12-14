import { Request, Response } from 'express';
import { Job } from '../models/Job';
import { Country } from '../models/Country';
import { Category } from '../models/Category';
import { ContactMessage } from '../models/ContactMessage';
import { sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

// ADMIN: GET /api/admin/dashboard/stats
export const getDashboardStats = asyncHandler(async (_req: Request, res: Response) => {
  const now = new Date();

  const [
    totalJobs,
    publishedJobs,
    draftJobs,
    expiredJobs,
    featuredJobs,
    totalCountries,
    totalCategories,
    unreadMessages,
    totalMessages,
    recentJobs,
    jobsByCountry,
  ] = await Promise.all([
    Job.countDocuments(),
    Job.countDocuments({
      status: 'published',
      $or: [
        { applicationDeadline: { $exists: false } },
        { applicationDeadline: null },
        { applicationDeadline: { $gte: now } },
      ],
    }),
    Job.countDocuments({ status: 'draft' }),
    Job.countDocuments({
      $or: [{ status: 'expired' }, { status: 'published', applicationDeadline: { $lt: now } }],
    }),
    Job.countDocuments({ isFeatured: true }),
    Country.countDocuments(),
    Category.countDocuments(),
    ContactMessage.countDocuments({ status: 'unread' }),
    ContactMessage.countDocuments(),
    Job.find()
      .populate('country', 'name slug flag isoCode flagImage')
      .populate('category', 'name')
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),
    Job.aggregate([
      { $match: { status: 'published' } },
      { $group: { _id: '$country', count: { $sum: 1 } } },
      {
        $lookup: {
          from: 'countries',
          localField: '_id',
          foreignField: '_id',
          as: 'country',
        },
      },
      { $unwind: '$country' },
      { $project: { name: '$country.name', slug: '$country.slug', flag: '$country.flag', isoCode: '$country.isoCode', flagImage: '$country.flagImage', count: 1 } },
      { $sort: { count: -1 } },
      { $limit: 6 },
    ]),
  ]);

  sendSuccess(
    res,
    {
      counts: {
        totalJobs,
        publishedJobs,
        draftJobs,
        expiredJobs,
        featuredJobs,
        totalCountries,
        totalCategories,
        unreadMessages,
        totalMessages,
      },
      recentJobs,
      jobsByCountry,
    },
    'Dashboard statistics fetched'
  );
});

