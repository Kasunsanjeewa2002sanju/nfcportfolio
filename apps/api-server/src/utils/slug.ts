import slugify from 'slugify';
import { v4 as uuidv4 } from 'uuid';

export const generateSlug = (text: string): string => {
  const baseSlug = slugify(text, {
    lower: true,
    strict: true,
    trim: true,
  });
  const uniqueSuffix = uuidv4().slice(0, 6);
  return `${baseSlug}-${uniqueSuffix}`;
};

export const sanitizeSlug = (slug: string): string => {
  return slugify(slug, {
    lower: true,
    strict: true,
    trim: true,
  });
};
