import type { BlogPost, PropertyListing } from './site-data';

export function nextCarouselIndex(current: number, length: number): number {
  if (length <= 0) return 0;
  return (current + 1) % length;
}

export function prevCarouselIndex(current: number, length: number): number {
  if (length <= 0) return 0;
  return (current - 1 + length) % length;
}

export function getCarouselWindow<T>(items: T[], startIndex: number, count: number): T[] {
  if (items.length === 0 || count <= 0) return [];
  const safeCount = Math.min(count, items.length);
  const result: T[] = [];
  for (let i = 0; i < safeCount; i++) {
    result.push(items[(startIndex + i) % items.length]);
  }
  return result;
}

export function getLatestProperties(
  properties: PropertyListing[],
  limit = 4
): PropertyListing[] {
  return [...properties]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

export function formatPropertyPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function validateEmailAddress(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter an email address.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validateVisitBooking(input: {
  name: string;
  email: string;
  preferredDate: string;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  const emailCheck = validateEmailAddress(input.email);
  if (!emailCheck.valid && emailCheck.error) {
    errors.email = emailCheck.error;
  }
  if (!input.preferredDate.trim()) {
    errors.preferredDate = 'Please select a preferred tour date.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactInquiry(input: {
  name: string;
  email: string;
  service: string;
  message: string;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  const emailCheck = validateEmailAddress(input.email);
  if (!emailCheck.valid && emailCheck.error) {
    errors.email = emailCheck.error;
  }
  if (!input.service.trim()) {
    errors.service = 'Please choose an inquiry category.';
  }
  if (!input.message.trim() || input.message.trim().length < 8) {
    errors.message = 'Please enter a short message (at least 8 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterBlogPosts(
  posts: BlogPost[],
  filters: { query?: string; category?: string; tag?: string }
): BlogPost[] {
  const q = (filters.query ?? '').trim().toLowerCase();
  const cat = (filters.category ?? '').trim().toLowerCase();
  const tag = (filters.tag ?? '').trim().toLowerCase();

  return posts.filter((post) => {
    if (cat && post.category.toLowerCase() !== cat) {
      return false;
    }
    if (tag && !post.tags.some((t) => t.toLowerCase() === tag)) {
      return false;
    }
    if (q) {
      const matchesTitle = post.title.toLowerCase().includes(q);
      const matchesExcerpt = post.excerpt.toLowerCase().includes(q);
      const matchesCategory = post.category.toLowerCase().includes(q);
      const matchesTags = post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTitle || matchesExcerpt || matchesCategory || matchesTags;
    }
    return true;
  });
}

export function getBlogCategoriesWithCounts(
  posts: BlogPost[]
): { category: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => a.category.localeCompare(b.category));
}

export function getPopularBlogTags(posts: BlogPost[]): string[] {
  const tags = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags) {
      tags.add(tag);
    }
  }
  return Array.from(tags).sort((a, b) => a.localeCompare(b));
}

export function getAdjacentBlogPosts(
  posts: BlogPost[],
  currentId: string
): { prev: BlogPost | null; next: BlogPost | null } {
  const index = posts.findIndex((p) => p.id === currentId);
  if (index === -1 || posts.length <= 1) {
    return { prev: null, next: null };
  }
  const prev = posts[(index - 1 + posts.length) % posts.length];
  const next = posts[(index + 1) % posts.length];
  return { prev, next };
}

export function validateBlogComment(input: {
  name: string;
  email: string;
  comment: string;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  const emailCheck = validateEmailAddress(input.email);
  if (!emailCheck.valid && emailCheck.error) {
    errors.email = emailCheck.error;
  }
  if (!input.comment.trim() || input.comment.trim().length < 5) {
    errors.comment = 'Please write a brief comment (at least 5 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export type PropertySortOption = 'default' | 'price-asc' | 'price-desc' | 'rating-desc' | 'newest';

export function getPropertyPriceBounds(
  properties: PropertyListing[]
): { min: number; max: number } {
  if (properties.length === 0) return { min: 0, max: 0 };
  let min = properties[0].price;
  let max = properties[0].price;
  for (const item of properties) {
    if (item.price < min) min = item.price;
    if (item.price > max) max = item.price;
  }
  return { min, max };
}

export function getUniquePropertyLocations(properties: PropertyListing[]): string[] {
  const seen = new Set<string>();
  for (const item of properties) {
    seen.add(item.location);
  }
  return Array.from(seen).sort((a, b) => a.localeCompare(b));
}

export function filterAndSortProperties(
  properties: PropertyListing[],
  options: {
    location?: string;
    minPrice?: number;
    maxPrice?: number;
    minRating?: number | null;
    sortBy?: PropertySortOption;
  }
): PropertyListing[] {
  const loc = (options.location ?? '').trim().toLowerCase();
  const minP = options.minPrice ?? 0;
  const maxP = options.maxPrice ?? Number.MAX_SAFE_INTEGER;
  const minR = options.minRating ?? null;

  const filtered = properties.filter((item) => {
    if (loc && item.location.toLowerCase() !== loc) {
      return false;
    }
    if (item.price < minP || item.price > maxP) {
      return false;
    }
    if (minR !== null && item.rating < minR) {
      return false;
    }
    return true;
  });

  const sortBy = options.sortBy ?? 'default';
  if (sortBy === 'price-asc') {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (sortBy === 'price-desc') {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  if (sortBy === 'rating-desc') {
    return [...filtered].sort((a, b) => b.rating - a.rating);
  }
  if (sortBy === 'newest') {
    return [...filtered].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  return filtered;
}

export function validateOwnerInquiry(input: {
  name: string;
  email: string;
  message: string;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  const emailCheck = validateEmailAddress(input.email);
  if (!emailCheck.valid && emailCheck.error) {
    errors.email = emailCheck.error;
  }
  if (!input.message.trim() || input.message.trim().length < 5) {
    errors.message = 'Please enter a message (at least 5 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validatePropertyReview(input: {
  author: string;
  rating: number;
  comment: string;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input.author.trim() || input.author.trim().length < 2) {
    errors.author = 'Please enter your name.';
  }
  if (input.rating < 1 || input.rating > 5) {
    errors.rating = 'Please select a star rating from 1 to 5.';
  }
  if (!input.comment.trim() || input.comment.trim().length < 5) {
    errors.comment = 'Please write a brief review (at least 5 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export const ADMIN_EMAIL = 'sajith.lexmo@gmail.com';
export const INITIAL_ADMIN_PASSWORD = ['Sajith', '@', '1997'].join('');

export function authenticateAdmin(
  email: string,
  password: string,
  activePassword: string = INITIAL_ADMIN_PASSWORD
): { valid: boolean; error?: string } {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !password) {
    return { valid: false, error: 'Please enter both your email address and password.' };
  }
  if (cleanEmail !== ADMIN_EMAIL || password !== activePassword) {
    return { valid: false, error: 'Invalid administrator credentials. Please try again.' };
  }
  return { valid: true };
}

export function validateAdminPropertyInput(input: {
  name: string;
  category: string;
  type: string;
  status: string;
  beds: number;
  baths: number;
  location: string;
  price: number;
  galleryCount: number;
  floorPlanImage: string;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Property name is required.';
  }
  if (!input.category.trim()) {
    errors.category = 'Please choose a category.';
  }
  if (!input.type.trim()) {
    errors.type = 'Please enter a property type.';
  }
  if (!input.status.trim()) {
    errors.status = 'Please choose Sale or Sold status.';
  }
  if (!Number.isFinite(input.beds) || input.beds < 1) {
    errors.beds = 'Enter at least 1 bedroom.';
  }
  if (!Number.isFinite(input.baths) || input.baths < 1) {
    errors.baths = 'Enter at least 1 bathroom.';
  }
  if (!Number.isFinite(input.price) || input.price <= 0) {
    errors.price = 'Enter a valid property price.';
  }
  if (!input.location.trim()) {
    errors.location = 'Location is required.';
  }
  if (input.galleryCount < 1) {
    errors.gallery = 'Select or upload at least one gallery photo.';
  }
  if (!input.floorPlanImage.trim()) {
    errors.floorPlanImage = 'Select or upload a floor plan image.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateAdminReviewInput(input: {
  name: string;
  rating: number;
  description: string;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Reviewer name is required.';
  }
  if (!Number.isFinite(input.rating) || input.rating < 1 || input.rating > 5) {
    errors.rating = 'Select a star rating between 1 and 5.';
  }
  if (!input.description.trim() || input.description.trim().length < 8) {
    errors.description = 'Please enter a review description (min 8 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validatePasswordChange(
  input: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  },
  activePassword: string
): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (input.currentPassword !== activePassword) {
    errors.currentPassword = 'Current password does not match.';
  }
  if (!input.newPassword || input.newPassword.length < 6) {
    errors.newPassword = 'New password must be at least 6 characters.';
  }
  if (input.newPassword !== input.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateAdminSettings(input: {
  address: string;
  phones: string[];
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input.address.trim() || input.address.trim().length < 5) {
    errors.address = 'Please enter a valid office address.';
  }
  const cleanPhones = input.phones.map((p) => p.trim()).filter(Boolean);
  if (cleanPhones.length === 0) {
    errors.phones = 'Please enter at least one phone number.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateAdminBlogInput(input: {
  title: string;
  category: string;
  author: string;
  excerpt: string;
  contentHtml: string;
  plainTextContent: string;
  image: string;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input.title.trim() || input.title.trim().length < 4) {
    errors.title = 'Article title is required (min 4 characters).';
  }
  if (!input.category.trim()) {
    errors.category = 'Please choose or enter a category.';
  }
  if (!input.author.trim() || input.author.trim().length < 2) {
    errors.author = 'Author name is required.';
  }
  if (!input.excerpt.trim() || input.excerpt.trim().length < 10) {
    errors.excerpt = 'Short excerpt is required (min 10 characters).';
  }
  if (!input.plainTextContent.trim() || input.plainTextContent.trim().length < 20) {
    errors.contentHtml = 'Article content is required (min 20 characters in editor).';
  }
  if (!input.image.trim()) {
    errors.image = 'Please choose or upload a cover image.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

