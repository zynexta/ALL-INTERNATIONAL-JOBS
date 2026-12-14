import mongoose from 'mongoose';

export const toSlug = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+|-+$/g, '');
};

/**
 * Generates a unique slug for a Mongoose model, appending a numeric suffix if needed.
 */
export const generateUniqueSlug = async (
  model: mongoose.Model<any>,
  baseText: string,
  excludeId?: string
): Promise<string> => {
  const baseSlug = toSlug(baseText) || `item-${Date.now()}`;
  let slug = baseSlug;
  let counter = 1;

  // eslint-disable-next-line no-constant-condition
  while (true) {
    const query: Record<string, unknown> = { slug };
    if (excludeId && mongoose.Types.ObjectId.isValid(excludeId)) {
      query._id = { $ne: excludeId };
    }
    const existing = await model.findOne(query).select('_id').lean();
    if (!existing) {
      return slug;
    }
    slug = `${baseSlug}-${counter}`;
    counter += 1;
  }
};

