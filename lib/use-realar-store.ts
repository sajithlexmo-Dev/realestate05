'use client';

import { useSyncExternalStore } from 'react';
import {
  SITE_CONTENT,
  type BlogPost,
  type BrandSocialLink,
  type ClientTestimonial,
  type PropertyListing,
} from './site-data';
import {
  ADMIN_EMAIL,
  INITIAL_ADMIN_PASSWORD,
  authenticateAdmin,
} from './realar-logic';

const STORE_EVENT = 'realar-store-updated';

const KEY_SESSION = 'realar_admin_session_v1';
const KEY_PASSWORD = 'realar_admin_password_v1';
const KEY_CUSTOM_PROPS = 'realar_custom_properties_v1';
const KEY_STATUS_OVERRIDES = 'realar_property_status_v1';
const KEY_CUSTOM_REVIEWS = 'realar_custom_reviews_v1';
const KEY_SETTINGS = 'realar_site_settings_v1';
const KEY_CUSTOM_BLOGS = 'realar_custom_blogs_v1';
const KEY_EDITED_BLOGS = 'realar_edited_blogs_v1';
const KEY_DELETED_BLOGS = 'realar_deleted_blogs_v1';

export interface SiteContactSettings {
  address: string;
  phones: string[];
  socials: BrandSocialLink[];
}

export interface StoredAdminReview {
  id: string;
  name: string;
  rating: number;
  description: string;
  createdAt: string;
}

interface StoreSnapshot {
  hydrated: boolean;
  isAuthenticated: boolean;
  adminEmail: string | null;
  activePassword: string;
  customProperties: PropertyListing[];
  statusOverrides: Record<string, PropertyListing['purpose']>;
  customReviews: StoredAdminReview[];
  settings: SiteContactSettings;
  customBlogs: BlogPost[];
  editedBlogs: Record<string, BlogPost>;
  deletedBlogIds: string[];
}

const DEFAULT_SETTINGS: SiteContactSettings = {
  address: SITE_CONTENT.brand.address,
  phones: SITE_CONTENT.brand.phones,
  socials: SITE_CONTENT.brand.socials,
};

const SERVER_SNAPSHOT: StoreSnapshot = {
  hydrated: false,
  isAuthenticated: false,
  adminEmail: null,
  activePassword: INITIAL_ADMIN_PASSWORD,
  customProperties: [],
  statusOverrides: {},
  customReviews: [],
  settings: DEFAULT_SETTINGS,
  customBlogs: [],
  editedBlogs: {},
  deletedBlogIds: [],
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

let cachedSignature = '';
let cachedSnapshot: StoreSnapshot = SERVER_SNAPSHOT;

function getClientSnapshot(): StoreSnapshot {
  if (typeof window === 'undefined') return SERVER_SNAPSHOT;

  const sSession = window.localStorage.getItem(KEY_SESSION) ?? '';
  const sPw = window.localStorage.getItem(KEY_PASSWORD) ?? '';
  const sProps = window.localStorage.getItem(KEY_CUSTOM_PROPS) ?? '';
  const sStatus = window.localStorage.getItem(KEY_STATUS_OVERRIDES) ?? '';
  const sRevs = window.localStorage.getItem(KEY_CUSTOM_REVIEWS) ?? '';
  const sSet = window.localStorage.getItem(KEY_SETTINGS) ?? '';
  const sBlogs = window.localStorage.getItem(KEY_CUSTOM_BLOGS) ?? '';
  const sEditedBlogs = window.localStorage.getItem(KEY_EDITED_BLOGS) ?? '';
  const sDeletedBlogs = window.localStorage.getItem(KEY_DELETED_BLOGS) ?? '';

  const signature = [
    sSession,
    sPw,
    sProps,
    sStatus,
    sRevs,
    sSet,
    sBlogs,
    sEditedBlogs,
    sDeletedBlogs,
  ].join('||');

  if (cachedSnapshot.hydrated && signature === cachedSignature) {
    return cachedSnapshot;
  }

  const session = readJson<{ email?: string } | null>(KEY_SESSION, null);
  cachedSignature = signature;
  cachedSnapshot = {
    hydrated: true,
    isAuthenticated: Boolean(session?.email),
    adminEmail: session?.email ?? null,
    activePassword: sPw || INITIAL_ADMIN_PASSWORD,
    customProperties: readJson<PropertyListing[]>(KEY_CUSTOM_PROPS, []),
    statusOverrides: readJson<Record<string, PropertyListing['purpose']>>(KEY_STATUS_OVERRIDES, {}),
    customReviews: readJson<StoredAdminReview[]>(KEY_CUSTOM_REVIEWS, []),
    settings: readJson<SiteContactSettings>(KEY_SETTINGS, DEFAULT_SETTINGS),
    customBlogs: readJson<BlogPost[]>(KEY_CUSTOM_BLOGS, []),
    editedBlogs: readJson<Record<string, BlogPost>>(KEY_EDITED_BLOGS, {}),
    deletedBlogIds: readJson<string[]>(KEY_DELETED_BLOGS, []),
  };

  return cachedSnapshot;
}

function getServerSnapshot(): StoreSnapshot {
  return SERVER_SNAPSHOT;
}

function subscribe(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener(STORE_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(STORE_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

function writeJson<T>(key: string, value: T) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(STORE_EVENT));
}

export function useRealarStore() {
  const snap = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const properties: PropertyListing[] = [
    ...snap.customProperties,
    ...SITE_CONTENT.properties,
  ].map((prop) =>
    snap.statusOverrides[prop.id] ? { ...prop, purpose: snap.statusOverrides[prop.id] } : prop
  );

  const testimonials: ClientTestimonial[] = [
    ...snap.customReviews.map((rev) => ({
      id: rev.id,
      quote: rev.description,
      rating: rev.rating,
      clientName: rev.name,
      clientRole: 'Verified Realar Client',
      avatar: '/images/team_janny_mari_1796794163720.jpg',
      primaryImage: '/images/hero_modern_villa_1796794162444.jpg',
      secondaryImage: '/images/luxury_living_interior_1796794162387.jpg',
    })),
    ...SITE_CONTENT.testimonials,
  ];

  const deletedSet = new Set(snap.deletedBlogIds);
  const blogs: BlogPost[] = [...snap.customBlogs, ...SITE_CONTENT.blogs]
    .filter((b) => !deletedSet.has(b.id))
    .map((b) => snap.editedBlogs[b.id] ?? b);

  const login = (email: string, password: string) => {
    const storedPw =
      typeof window !== 'undefined'
        ? window.localStorage.getItem(KEY_PASSWORD) || INITIAL_ADMIN_PASSWORD
        : snap.activePassword;
    const result = authenticateAdmin(email, password, storedPw);
    if (!result.valid) {
      return result;
    }
    writeJson(KEY_SESSION, { email: ADMIN_EMAIL });
    return { valid: true };
  };

  const logout = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(KEY_SESSION);
      window.dispatchEvent(new Event(STORE_EVENT));
    }
  };

  const changePassword = (newPassword: string) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(KEY_PASSWORD, newPassword);
      window.dispatchEvent(new Event(STORE_EVENT));
    }
  };

  const addProperty = (property: PropertyListing) => {
    const next = [property, ...snap.customProperties];
    writeJson(KEY_CUSTOM_PROPS, next);
  };

  const togglePropertyStatus = (id: string, current: PropertyListing['purpose']) => {
    const nextStatus: PropertyListing['purpose'] = current === 'Sold' ? 'For Sale' : 'Sold';
    writeJson(KEY_STATUS_OVERRIDES, { ...snap.statusOverrides, [id]: nextStatus });
  };

  const deleteCustomProperty = (id: string) => {
    writeJson(
      KEY_CUSTOM_PROPS,
      snap.customProperties.filter((p) => p.id !== id)
    );
  };

  const addReview = (input: { name: string; rating: number; description: string }) => {
    const newItem: StoredAdminReview = {
      id: `admin-rev-${Date.now()}`,
      name: input.name.trim(),
      rating: input.rating,
      description: input.description.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    writeJson(KEY_CUSTOM_REVIEWS, [newItem, ...snap.customReviews]);
  };

  const deleteCustomReview = (id: string) => {
    writeJson(
      KEY_CUSTOM_REVIEWS,
      snap.customReviews.filter((r) => r.id !== id)
    );
  };

  const saveSettings = (nextSettings: SiteContactSettings) => {
    writeJson(KEY_SETTINGS, nextSettings);
  };

  const addBlog = (post: BlogPost) => {
    writeJson(KEY_CUSTOM_BLOGS, [post, ...snap.customBlogs]);
  };

  const updateBlog = (post: BlogPost) => {
    const isCustom = snap.customBlogs.some((b) => b.id === post.id);
    if (isCustom) {
      writeJson(
        KEY_CUSTOM_BLOGS,
        snap.customBlogs.map((b) => (b.id === post.id ? post : b))
      );
    } else {
      writeJson(KEY_EDITED_BLOGS, { ...snap.editedBlogs, [post.id]: post });
    }
  };

  const deleteBlog = (id: string) => {
    const isCustom = snap.customBlogs.some((b) => b.id === id);
    if (isCustom) {
      writeJson(
        KEY_CUSTOM_BLOGS,
        snap.customBlogs.filter((b) => b.id !== id)
      );
    } else if (!snap.deletedBlogIds.includes(id)) {
      writeJson(KEY_DELETED_BLOGS, [...snap.deletedBlogIds, id]);
    }
  };

  return {
    hydrated: snap.hydrated,
    isAuthenticated: snap.isAuthenticated,
    adminEmail: snap.adminEmail,
    activePassword: snap.activePassword,
    properties,
    customPropertyIds: new Set(snap.customProperties.map((p) => p.id)),
    customReviews: snap.customReviews,
    testimonials,
    settings: snap.settings,
    blogs,
    customBlogIds: new Set(snap.customBlogs.map((b) => b.id)),
    login,
    logout,
    changePassword,
    addProperty,
    togglePropertyStatus,
    deleteCustomProperty,
    addReview,
    deleteCustomReview,
    saveSettings,
    addBlog,
    updateBlog,
    deleteBlog,
  };
}
