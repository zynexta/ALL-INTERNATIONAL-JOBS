import { Request, Response } from 'express';
import { WebsiteSettings } from '../models/WebsiteSettings';
import { Job } from '../models/Job';
import { Country } from '../models/Country';
import { sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { deleteStoredImageByUrl } from '../services/storageService';

const getOrCreateSettings = async () => {
  let settings = await WebsiteSettings.findOne();
  if (!settings) {
    settings = await WebsiteSettings.create({});
  }
  return settings;
};

// PUBLIC: GET /api/settings
export const getPublicSettings = asyncHandler(async (_req: Request, res: Response) => {
  const settings = await getOrCreateSettings();

  const startOfToday = new Date();
  startOfToday.setUTCHours(0, 0, 0, 0);

  const [publishedJobsCount, activeCountriesCount] = await Promise.all([
    Job.countDocuments({
      status: 'published',
      $or: [
        { applicationDeadline: { $exists: false } },
        { applicationDeadline: null },
        { applicationDeadline: { $gte: startOfToday } },
      ],
    }),
    Country.countDocuments({ isActive: true }),
  ]);

  sendSuccess(
    res,
    {
      ...settings.toObject(),
      liveStats: {
        publishedJobsCount,
        activeCountriesCount,
      },
    },
    'Website settings fetched'
  );
});

// ADMIN: GET /api/admin/settings
export const getAdminSettings = asyncHandler(async (_req: Request, res: Response) => {
  const settings = await getOrCreateSettings();
  sendSuccess(res, settings, 'Admin settings fetched');
});

// ADMIN: PUT /api/admin/settings
export const updateSettings = asyncHandler(async (req: Request, res: Response) => {
  const settings = await getOrCreateSettings();
  const prevLogoUrl = settings.logoUrl;
  const prevHeroImage = settings.heroImage;

  Object.assign(settings, req.body);
  await settings.save();

  if (req.body.logoUrl !== undefined && prevLogoUrl && req.body.logoUrl !== prevLogoUrl) {
    await deleteStoredImageByUrl(prevLogoUrl);
  }
  if (req.body.heroImage !== undefined && prevHeroImage && req.body.heroImage !== prevHeroImage) {
    await deleteStoredImageByUrl(prevHeroImage);
  }

  sendSuccess(res, settings, 'Website settings updated successfully');
});

