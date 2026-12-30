'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  Star,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Plus,
  Trash2,
  Upload,
  CheckCircle2,
  MapPin,
  BedDouble,
  Bath,
  Car,
  ArrowUpDown,
  Lock,
  Phone,
  RefreshCw,
  FileText,
  Pencil,
  Eye,
} from 'lucide-react';
import type { BlogPost, BrandSocialLink, PropertyListing, SocialIconName } from '@/lib/site-data';
import {
  formatPropertyPrice,
  validateAdminBlogInput,
  validateAdminPropertyInput,
  validateAdminReviewInput,
  validateAdminSettings,
  validatePasswordChange,
} from '@/lib/realar-logic';
import {
  getUnifiedBlogHtml,
  isSafeRichImageUrl,
  sanitizeRichHtml,
  stripRichHtmlToPlainText,
} from '@/lib/rich-text';
import { useRealarStore } from '@/lib/use-realar-store';
import { SocialIcon } from './SocialIcon';
import BlogWysiwygEditor from './BlogWysiwygEditor';

type AdminTab = 'dashboard' | 'property' | 'blog' | 'review' | 'setting';

const DEFAULT_BLOG_HTML =
  '<h2>Architectural Perspective</h2><p>Share insights on spatial planning, daylight orientation, and enduring material craft across contemporary residences.</p><blockquote><p><strong>Design belongs to light, proportion, and quiet permanence.</strong></p></blockquote>';

const PRESET_GALLERY_PHOTOS = [
  {
    src: '/images/hero_modern_villa_1796794162444.jpg',
    alt: 'Modern villa twilight exterior and infinity pool',
    caption: 'Twilight Exterior & Infinity Pool',
  },
  {
    src: '/images/eco_solar_residence_1796794161626.jpg',
    alt: 'Stone and timber pavilion with solar roofing',
    caption: 'Solar Wing & Courtyard Lawn',
  },
  {
    src: '/images/luxury_living_interior_1796794162387.jpg',
    alt: 'Double-height travertine salon opening to terrace',
    caption: 'Travertine Living Gallery',
  },
];

const SOCIAL_ICON_OPTIONS: { value: SocialIconName; label: string }[] = [
  { value: 'facebook', label: 'Facebook' },
  { value: 'twitter', label: 'Twitter / X' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'globe', label: 'Website / Globe' },
];

export default function AdminDashboardContent() {
  const router = useRouter();
  const store = useRealarStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Add Property Form State
  const [propName, setPropName] = useState('');
  const [propCategory, setPropCategory] = useState('Resort');
  const [propType, setPropType] = useState('Residential');
  const [propStatus, setPropStatus] = useState<'For Sale' | 'Sold'>('For Sale');
  const [propPrice, setPropPrice] = useState('1650000');
  const [propBeds, setPropBeds] = useState('4');
  const [propBaths, setPropBaths] = useState('3');
  const [propSqft, setPropSqft] = useState('2800');
  const [propParking, setPropParking] = useState(true);
  const [propElevator, setPropElevator] = useState(true);
  const [propLocation, setPropLocation] = useState('');
  const [propGallery, setPropGallery] = useState<{ src: string; alt: string; caption: string }[]>([
    PRESET_GALLERY_PHOTOS[0],
  ]);
  const [propFloorPlanImage, setPropFloorPlanImage] = useState(
    '/images/eco_solar_residence_1796794161626.jpg'
  );
  const [propErrors, setPropErrors] = useState<Record<string, string>>({});
  const [propSuccess, setPropSuccess] = useState<string | null>(null);

  // Add Review Form State
  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revDescription, setRevDescription] = useState('');
  const [revErrors, setRevErrors] = useState<Record<string, string>>({});
  const [revSuccess, setRevSuccess] = useState<string | null>(null);

  // Add / Edit Blog Form State (Unified WYSIWYG Format)
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [blogTitle, setBlogTitle] = useState('');
  const [blogCategory, setBlogCategory] = useState('Property');
  const [blogAuthor, setBlogAuthor] = useState('Sajith Lexmo');
  const [blogReadTime, setBlogReadTime] = useState('5 min read');
  const [blogExcerpt, setBlogExcerpt] = useState('');
  const [blogTagsInput, setBlogTagsInput] = useState('Luxury, Real Estate, Architecture');
  const [blogImage, setBlogImage] = useState('/images/hero_modern_villa_1796794162444.jpg');
  const [blogContentHtml, setBlogContentHtml] = useState(DEFAULT_BLOG_HTML);
  const [blogErrors, setBlogErrors] = useState<Record<string, string>>({});
  const [blogSuccess, setBlogSuccess] = useState<string | null>(null);

  // Settings Form State (null = mirror store.settings directly without effect-driven setState)
  const [addressDraft, setAddressDraft] = useState<string | null>(null);
  const [phone1Draft, setPhone1Draft] = useState<string | null>(null);
  const [phone2Draft, setPhone2Draft] = useState<string | null>(null);
  const [socialsDraft, setSocialsDraft] = useState<BrandSocialLink[] | null>(null);
  const [settingsErrors, setSettingsErrors] = useState<Record<string, string>>({});
  const [settingsSaved, setSettingsSaved] = useState(false);

  const settingsAddress = addressDraft ?? store.settings.address;
  const settingsPhone1 = phone1Draft ?? store.settings.phones[0] ?? '';
  const settingsPhone2 = phone2Draft ?? store.settings.phones[1] ?? '';
  const settingsSocials = socialsDraft ?? store.settings.socials;

  // Change Password Form State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwErrors, setPwErrors] = useState<Record<string, string>>({});
  const [pwSaved, setPwSaved] = useState(false);

  useEffect(() => {
    if (store.hydrated && !store.isAuthenticated) {
      router.replace('/admin/login');
    }
  }, [store.hydrated, store.isAuthenticated, router]);

  if (!store.hydrated || !store.isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#16212A] text-white flex items-center justify-center">
        <div className="text-sm text-slate-300 tracking-wide">Loading administrator session...</div>
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'property', label: 'Property', icon: Building2 },
    { id: 'blog', label: 'Blogs', icon: FileText },
    { id: 'review', label: 'Review', icon: Star },
    { id: 'setting', label: 'Setting', icon: Settings },
  ];

  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const url = reader.result;
          setPropGallery((prev) => [
            ...prev,
            {
              src: url,
              alt: `${propName || 'Residence'} gallery image`,
              caption: file.name.replace(/\.[^.]+$/, ''),
            },
          ]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleFloorPlanUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPropFloorPlanImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddProperty = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(propPrice);
    const numericBeds = Number(propBeds);
    const numericBaths = Number(propBaths);
    const numericSqft = Math.max(400, Number(propSqft) || 2400);

    const check = validateAdminPropertyInput({
      name: propName,
      category: propCategory,
      type: propType,
      status: propStatus,
      beds: numericBeds,
      baths: numericBaths,
      location: propLocation,
      price: numericPrice,
      galleryCount: propGallery.length,
      floorPlanImage: propFloorPlanImage,
    });

    if (!check.valid) {
      setPropErrors(check.errors);
      setPropSuccess(null);
      return;
    }

    const codeNum = Math.floor(3000 + Math.random() * 6000);
    const newProperty: PropertyListing = {
      id: `prop-${codeNum}`,
      code: `ID-${codeNum}`,
      category: propCategory,
      propertyType: propType.trim(),
      title: propName.trim(),
      description: `${propType.trim()} residence in ${propLocation.trim()} featuring ${numericBeds} bedrooms, ${numericBaths} bathrooms, and tailored architectural finishes.`,
      aboutParagraphs: [
        `${propName.trim()} is a bespoke ${propType.toLowerCase()} residence located in ${propLocation.trim()}, crafted with natural stone, architectural glazing, and calm indoor-outdoor living flow.`,
        `Spanning ${numericSqft.toLocaleString()} sq ft across ${numericBeds} bedrooms and ${numericBaths} bathrooms, this property includes ${propParking ? 'dedicated enclosed parking' : 'private courtyard arrival'} and ${propElevator ? 'private elevator access' : 'gentle terraced circulation'}.`,
      ],
      price: numericPrice,
      purpose: propStatus,
      rating: 5.0,
      rooms: numericBeds + numericBaths + 2,
      beds: numericBeds,
      baths: numericBaths,
      sqft: numericSqft,
      parking: propParking,
      elevator: propElevator,
      wifi: true,
      location: propLocation.trim(),
      coordinatesLabel: '36.6002° N, 121.8947° W',
      neighborhoodLabel: `${propLocation.trim()} · Architectural Enclave`,
      image: propGallery[0].src,
      imageAlt: `${propName.trim()} architectural exterior`,
      gallery: propGallery,
      agentName: 'Janny Mari',
      agentAvatar: '/images/team_janny_mari_1796794163720.jpg',
      agentTenure: 'Member since 2021',
      agentEmail: 'janny@realar.com',
      highlights: [
        propParking ? 'Private enclosed parking' : 'Landscaped arrival court',
        propElevator ? 'Private elevator lift' : 'Open-tread architectural stair',
        `${numericBeds} Bed / ${numericBaths} Bath layout`,
      ],
      amenitiesChecklist: [
        'Landscaping',
        'Window Coverings',
        'Fireplace',
        'Fiber Internet',
        ...(propParking ? ['Car Parking'] : []),
        ...(propElevator ? ['Private Elevator'] : []),
      ],
      floorPlans: [
        {
          level: 'First Floor',
          planCode: 'solar-villa',
          sqft: `${Math.round(numericSqft * 0.6).toLocaleString()} sq ft`,
          summary:
            'Primary architectural floor layout featuring sunlit living gallery, open dining kitchen, and outdoor terrace.',
          floorPlanImage: propFloorPlanImage,
        },
        {
          level: 'Second Floor',
          planCode: 'skyline-pavilion',
          sqft: `${Math.round(numericSqft * 0.4).toLocaleString()} sq ft`,
          summary:
            'Elevated private bedroom suites with acoustic glazing and landscaped balcony orientation.',
          floorPlanImage: propFloorPlanImage,
        },
      ],
      reviews: [],
      createdAt: new Date().toISOString().slice(0, 10),
    };

    store.addProperty(newProperty);
    setPropErrors({});
    setPropSuccess(`Added "${newProperty.title}" (${newProperty.purpose}) to live listings.`);
    setPropName('');
    setPropLocation('');
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateAdminReviewInput({
      name: revName,
      rating: revRating,
      description: revDescription,
    });
    if (!check.valid) {
      setRevErrors(check.errors);
      setRevSuccess(null);
      return;
    }
    store.addReview({
      name: revName,
      rating: revRating,
      description: revDescription,
    });
    setRevErrors({});
    setRevSuccess(`Published ${revRating}-star review by ${revName.trim()} to Testimonials.`);
    setRevName('');
    setRevRating(5);
    setRevDescription('');
  };

  const resetBlogForm = () => {
    setEditingBlogId(null);
    setBlogTitle('');
    setBlogCategory('Property');
    setBlogAuthor('Sajith Lexmo');
    setBlogReadTime('5 min read');
    setBlogExcerpt('');
    setBlogTagsInput('Luxury, Real Estate, Architecture');
    setBlogImage('/images/hero_modern_villa_1796794162444.jpg');
    setBlogContentHtml(DEFAULT_BLOG_HTML);
    setBlogErrors({});
  };

  const handleBlogCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && isSafeRichImageUrl(reader.result)) {
        setBlogImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleEditBlogClick = (post: BlogPost) => {
    setEditingBlogId(post.id);
    setBlogTitle(post.title);
    setBlogCategory(post.category);
    setBlogAuthor(post.author);
    setBlogReadTime(post.readTime);
    setBlogExcerpt(post.excerpt);
    setBlogTagsInput(post.tags.join(', '));
    setBlogImage(post.image);
    setBlogContentHtml(getUnifiedBlogHtml(post));
    setBlogErrors({});
    setBlogSuccess(null);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBlogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sanitizedHtml = sanitizeRichHtml(blogContentHtml);
    const plainText = stripRichHtmlToPlainText(sanitizedHtml);

    const check = validateAdminBlogInput({
      title: blogTitle,
      category: blogCategory,
      author: blogAuthor,
      excerpt: blogExcerpt,
      contentHtml: sanitizedHtml,
      plainTextContent: plainText,
      image: blogImage,
    });

    if (!check.valid) {
      setBlogErrors(check.errors);
      setBlogSuccess(null);
      return;
    }

    const parsedTags = blogTagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const finalTags = parsedTags.length > 0 ? parsedTags : ['Real Estate', 'Architecture'];

    const existingPost = editingBlogId
      ? store.blogs.find((b) => b.id === editingBlogId)
      : undefined;

    const savedPost: BlogPost = {
      id: existingPost ? existingPost.id : `blog-${Date.now()}`,
      category: blogCategory.trim(),
      title: blogTitle.trim(),
      author: blogAuthor.trim(),
      date:
        existingPost?.date ??
        new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      readTime: blogReadTime.trim() || '5 min read',
      excerpt: blogExcerpt.trim(),
      subHeading: blogTitle.trim(),
      fullContent: [blogExcerpt.trim()],
      quote: { text: '', author: blogAuthor.trim() },
      secondaryHeading: '',
      secondaryIntro: '',
      secondaryImage: '',
      secondaryImageAlt: '',
      takeaways: [],
      tags: finalTags,
      image: blogImage.trim(),
      imageAlt: `${blogTitle.trim()} cover image`,
      contentHtml: sanitizedHtml,
    };

    if (existingPost) {
      store.updateBlog(savedPost);
      setBlogSuccess(`Updated article "${savedPost.title}" across public blog feeds.`);
    } else {
      store.addBlog(savedPost);
      setBlogSuccess(`Published "${savedPost.title}" to the live blog feed.`);
    }
    resetBlogForm();
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const phones = [settingsPhone1.trim(), settingsPhone2.trim()].filter(Boolean);
    const check = validateAdminSettings({
      address: settingsAddress,
      phones,
    });
    if (!check.valid) {
      setSettingsErrors(check.errors);
      setSettingsSaved(false);
      return;
    }
    store.saveSettings({
      address: settingsAddress.trim(),
      phones,
      socials: settingsSocials.map((s) => ({
        ...s,
        url: s.url.trim() || '#contact',
        label: s.label.trim() || s.icon,
      })),
    });
    setAddressDraft(null);
    setPhone1Draft(null);
    setPhone2Draft(null);
    setSocialsDraft(null);
    setSettingsErrors({});
    setSettingsSaved(true);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validatePasswordChange(
      { currentPassword, newPassword, confirmPassword },
      store.activePassword
    );
    if (!check.valid) {
      setPwErrors(check.errors);
      setPwSaved(false);
      return;
    }
    store.changePassword(newPassword);
    setPwErrors({});
    setPwSaved(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const saleCount = store.properties.filter((p) => p.purpose !== 'Sold').length;
  const soldCount = store.properties.filter((p) => p.purpose === 'Sold').length;

  return (
    <div className="min-h-screen bg-[#E9EFF3] text-[#1A252E] flex">
      {/* Left Sidebar (Desktop Fixed + Mobile Drawer) */}
      <aside
        aria-label="Admin Navigation"
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#16212A] text-white border-r border-white/10 flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-20 px-6 border-b border-white/10 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-lg border border-[#EED37E]/60 text-[#EED37E] flex items-center justify-center">
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <div className="font-display text-base font-bold tracking-[0.14em] leading-none">
                  REALAR
                </div>
                <div className="text-[10px] tracking-[0.18em] text-slate-400 mt-1">
                  ADMIN PANEL
                </div>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="lg:hidden text-slate-300 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Left Navigation Items (Icon + Page Title) */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#EED37E] text-[#162028]'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Footer */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>View Public Website</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              store.logout();
              router.replace('/admin/login');
            }}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium text-rose-300 hover:bg-rose-500/15 hover:text-rose-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header Bar */}
        <header className="h-20 bg-white border-b border-slate-200 px-6 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden w-10 h-10 rounded-lg border border-slate-300 flex items-center justify-center text-[#1A252E]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[#1A252E] capitalize">
                {navItems.find((i) => i.id === activeTab)?.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-xs font-medium text-[#4A5E6D]">
              {store.adminEmail}
            </span>
            <span className="w-9 h-9 rounded-full bg-[#1A252E] text-[#EED37E] text-xs font-bold flex items-center justify-center">
              SL
            </span>
          </div>
        </header>

        {/* Active Panel Content */}
        <main className="flex-1 p-6 sm:p-8 max-w-6xl w-full mx-auto space-y-8">
          {/* 1. DASHBOARD OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Short Summary KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#4A5E6D]">
                    <span>Total Properties</span>
                    <Building2 className="w-4 h-4 text-[#1A252E]" aria-hidden="true" />
                  </div>
                  <div className="font-display text-3xl font-bold text-[#1A252E] tabular-nums">
                    {store.properties.length}
                  </div>
                  <p className="text-xs text-[#4A5E6D]">Active architectural portfolio</p>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#4A5E6D]">
                    <span>For Sale / Sold</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  </div>
                  <div className="font-display text-3xl font-bold text-[#1A252E] tabular-nums">
                    {saleCount} / {soldCount}
                  </div>
                  <p className="text-xs text-[#4A5E6D]">Available vs. closed estates</p>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#4A5E6D]">
                    <span>Blog Articles</span>
                    <FileText className="w-4 h-4 text-[#1A252E]" aria-hidden="true" />
                  </div>
                  <div className="font-display text-3xl font-bold text-[#1A252E] tabular-nums">
                    {store.blogs.length}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('blog')}
                    className="text-xs font-semibold text-[#1A252E] hover:underline cursor-pointer"
                  >
                    Manage Blogs &rarr;
                  </button>
                </div>

                <div className="rounded-2xl bg-[#1A252E] text-white p-6 shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#EED37E]">
                    <span>Reviews &amp; Office</span>
                    <Star className="w-4 h-4 fill-[#EED37E] text-[#EED37E]" aria-hidden="true" />
                  </div>
                  <div className="font-display text-3xl font-bold tabular-nums">
                    {store.testimonials.length} Reviews
                  </div>
                  <p className="text-xs text-slate-300 truncate">{store.settings.phones[0]}</p>
                </div>
              </div>

              {/* Quick Snapshots */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-[#1A252E]">
                      Recent Property Listings
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('property')}
                      className="text-xs font-semibold text-[#1A252E] hover:underline cursor-pointer"
                    >
                      Manage All
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {store.properties.slice(0, 4).map((p) => (
                      <div key={p.id} className="py-3 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-14 h-11 rounded-lg overflow-hidden bg-slate-200 shrink-0">
                            <Image
                              src={p.image}
                              alt={p.title}
                              fill
                              sizes="56px"
                              unoptimized={p.image.startsWith('data:')}
                              referrerPolicy="no-referrer"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-[#1A252E] truncate">
                              {p.title}
                            </div>
                            <div className="text-xs text-[#4A5E6D] truncate">
                              {p.category} · {p.location}
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="text-sm font-bold text-[#1A252E] tabular-nums">
                            {formatPropertyPrice(p.price)}
                          </div>
                          <span
                            className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                              p.purpose === 'Sold'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {p.purpose}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-[#1A252E]">
                      Office & Social Info
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('setting')}
                      className="text-xs font-semibold text-[#1A252E] hover:underline cursor-pointer"
                    >
                      Edit Settings
                    </button>
                  </div>

                  <div className="space-y-3 text-sm text-[#2F404E]">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#1A252E] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{store.settings.address}</span>
                    </div>
                    <div className="flex items-start gap-2.5 tabular-nums">
                      <Phone className="w-4 h-4 text-[#1A252E] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{store.settings.phones.join(' · ')}</span>
                    </div>
                    <div className="pt-2 flex flex-wrap items-center gap-2">
                      {store.settings.socials.map((soc) => (
                        <span
                          key={soc.id}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#F1F5F8] border border-slate-200 px-3 py-1.5 text-xs font-medium text-[#1A252E]"
                        >
                          <SocialIcon name={soc.icon} className="w-3.5 h-3.5" />
                          <span>{soc.label}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. PROPERTY SECTION */}
          {activeTab === 'property' && (
            <div className="space-y-8">
              {/* Add Property Card */}
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="font-display text-xl font-bold text-[#1A252E]">
                    Add New Property
                  </h2>
                  <p className="text-xs text-[#4A5E6D] mt-1">
                    Publish a new architectural listing directly to the public Realar property catalog and detail gallery.
                  </p>
                </div>

                <form onSubmit={handleAddProperty} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    <div>
                      <label htmlFor="prop-name" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Property Name*
                      </label>
                      <input
                        id="prop-name"
                        type="text"
                        value={propName}
                        onChange={(e) => setPropName(e.target.value)}
                        placeholder="e.g. Horizon Cliff Villa"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                      />
                      {propErrors.name && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">{propErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="prop-category" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Category*
                      </label>
                      <select
                        id="prop-category"
                        value={propCategory}
                        onChange={(e) => setPropCategory(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                      >
                        <option value="Resort">Resort</option>
                        <option value="Apartment">Apartment</option>
                        <option value="Villa">Villa</option>
                        <option value="Penthouse">Penthouse</option>
                        <option value="Townhouse">Townhouse</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="prop-type" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Property Type*
                      </label>
                      <input
                        id="prop-type"
                        type="text"
                        value={propType}
                        onChange={(e) => setPropType(e.target.value)}
                        placeholder="Residential / Coastal Estate"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                      />
                      {propErrors.type && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">{propErrors.type}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="prop-status" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Status (Sale or Sold)*
                      </label>
                      <select
                        id="prop-status"
                        value={propStatus}
                        onChange={(e) => setPropStatus(e.target.value as 'For Sale' | 'Sold')}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                      >
                        <option value="For Sale">For Sale</option>
                        <option value="Sold">Sold</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="prop-price" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Price (USD)*
                      </label>
                      <input
                        id="prop-price"
                        type="number"
                        min={1000}
                        step={10000}
                        value={propPrice}
                        onChange={(e) => setPropPrice(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#1A252E]"
                      />
                      {propErrors.price && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">{propErrors.price}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="prop-location" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Location*
                      </label>
                      <input
                        id="prop-location"
                        type="text"
                        value={propLocation}
                        onChange={(e) => setPropLocation(e.target.value)}
                        placeholder="e.g. Malibu, California"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                      />
                      {propErrors.location && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">{propErrors.location}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="prop-beds" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Beds*
                      </label>
                      <input
                        id="prop-beds"
                        type="number"
                        min={1}
                        value={propBeds}
                        onChange={(e) => setPropBeds(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#1A252E]"
                      />
                    </div>

                    <div>
                      <label htmlFor="prop-baths" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Bathrooms*
                      </label>
                      <input
                        id="prop-baths"
                        type="number"
                        min={1}
                        value={propBaths}
                        onChange={(e) => setPropBaths(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#1A252E]"
                      />
                    </div>

                    <div>
                      <label htmlFor="prop-sqft" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Area (Sqft)
                      </label>
                      <input
                        id="prop-sqft"
                        type="number"
                        min={400}
                        value={propSqft}
                        onChange={(e) => setPropSqft(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#1A252E]"
                      />
                    </div>
                  </div>

                  {/* Parking & Elevator Toggles */}
                  <div className="flex flex-wrap items-center gap-6 pt-1">
                    <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#1A252E] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={propParking}
                        onChange={(e) => setPropParking(e.target.checked)}
                        className="w-4 h-4 accent-[#1A252E] rounded cursor-pointer"
                      />
                      <Car className="w-4 h-4 text-[#1A252E]" aria-hidden="true" />
                      <span>Parking Included</span>
                    </label>

                    <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#1A252E] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={propElevator}
                        onChange={(e) => setPropElevator(e.target.checked)}
                        className="w-4 h-4 accent-[#1A252E] rounded cursor-pointer"
                      />
                      <ArrowUpDown className="w-4 h-4 text-[#1A252E]" aria-hidden="true" />
                      <span>Elevator Access</span>
                    </label>
                  </div>

                  {/* Gallery Images & Floor Plan Image */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2 border-t border-slate-200">
                    {/* Gallery Picker / Upload */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#1A252E]">
                          Gallery Photos* ({propGallery.length})
                        </span>
                        <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 hover:border-[#1A252E] px-3 py-1.5 text-xs font-semibold text-[#1A252E] cursor-pointer">
                          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Upload Photos</span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleGalleryUpload}
                            className="sr-only"
                          />
                        </label>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {PRESET_GALLERY_PHOTOS.map((preset) => (
                          <button
                            key={preset.caption}
                            type="button"
                            onClick={() =>
                              setPropGallery((prev) =>
                                prev.some((item) => item.src === preset.src) ? prev : [...prev, preset]
                              )
                            }
                            className="text-[11px] rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 px-2.5 py-1 text-[#1A252E] cursor-pointer"
                          >
                            + {preset.caption}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-3 gap-2.5">
                        {propGallery.map((g, idx) => (
                          <div key={`${g.caption}-${idx}`} className="relative h-20 rounded-xl overflow-hidden bg-slate-200 group">
                            <Image
                              src={g.src}
                              alt={g.alt}
                              fill
                              sizes="120px"
                              unoptimized={g.src.startsWith('data:')}
                              referrerPolicy="no-referrer"
                              className="object-cover"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setPropGallery((prev) => prev.filter((_, i) => i !== idx))
                              }
                              aria-label={`Remove gallery photo ${idx + 1}`}
                              className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                      {propErrors.gallery && (
                        <p role="alert" className="text-xs text-rose-600">{propErrors.gallery}</p>
                      )}
                    </div>

                    {/* Floor Plan Image Picker / Upload */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#1A252E]">
                          Floor Plan Image*
                        </span>
                        <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 hover:border-[#1A252E] px-3 py-1.5 text-xs font-semibold text-[#1A252E] cursor-pointer">
                          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Upload Floor Plan</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFloorPlanUpload}
                            className="sr-only"
                          />
                        </label>
                      </div>

                      <div className="relative h-32 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                        <Image
                          src={propFloorPlanImage}
                          alt="Selected property floor plan preview"
                          fill
                          sizes="400px"
                          unoptimized={propFloorPlanImage.startsWith('data:')}
                          referrerPolicy="no-referrer"
                          className="object-cover"
                        />
                      </div>
                      {propErrors.floorPlanImage && (
                        <p role="alert" className="text-xs text-rose-600">
                          {propErrors.floorPlanImage}
                        </p>
                      )}
                    </div>
                  </div>

                  {propSuccess && (
                    <p
                      role="status"
                      className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-emerald-800 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{propSuccess}</span>
                    </p>
                  )}

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#1A252E] hover:bg-[#273642] text-white font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#EED37E]" aria-hidden="true" />
                      <span>Add Property Listing</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Property Inventory List */}
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
                <h2 className="font-display text-xl font-bold text-[#1A252E]">
                  All Properties ({store.properties.length})
                </h2>

                <div className="space-y-3">
                  {store.properties.map((p) => {
                    const isCustom = store.customPropertyIds.has(p.id);
                    return (
                      <div
                        key={p.id}
                        className="rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-slate-200 shrink-0">
                            <Image
                              src={p.image}
                              alt={p.title}
                              fill
                              sizes="64px"
                              unoptimized={p.image.startsWith('data:')}
                              referrerPolicy="no-referrer"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <Link
                                href={`/properties/${p.id}`}
                                className="font-display text-base font-bold text-[#1A252E] hover:underline truncate"
                              >
                                {p.title}
                              </Link>
                              <span
                                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                                  p.purpose === 'Sold'
                                    ? 'bg-rose-100 text-rose-800'
                                    : 'bg-emerald-100 text-emerald-800'
                                }`}
                              >
                                {p.purpose}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-[#4A5E6D] mt-0.5 tabular-nums">
                              <span>{p.category}</span>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1">
                                <BedDouble className="w-3.5 h-3.5" aria-hidden="true" />
                                {p.beds} Beds
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Bath className="w-3.5 h-3.5" aria-hidden="true" />
                                {p.baths} Baths
                              </span>
                              <span>·</span>
                              <span>{p.location}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => store.togglePropertyStatus(p.id, p.purpose)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 hover:border-[#1A252E] px-3 py-1.5 text-xs font-semibold text-[#1A252E] cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Mark {p.purpose === 'Sold' ? 'For Sale' : 'Sold'}</span>
                          </button>

                          {isCustom && (
                            <button
                              type="button"
                              onClick={() => store.deleteCustomProperty(p.id)}
                              aria-label={`Remove ${p.title}`}
                              className="w-8 h-8 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 3. BLOG MANAGEMENT SECTION (WYSIWYG Unified Editor) */}
          {activeTab === 'blog' && (
            <div className="space-y-8">
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="border-b border-slate-200 pb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#1A252E]">
                      {editingBlogId ? 'Edit Blog Article' : 'Publish New Blog Article'}
                    </h2>
                    <p className="text-xs text-[#4A5E6D] mt-1">
                      Compose all blog details in one unified rich-text format with custom fonts, styling, and inline images.
                    </p>
                  </div>
                  {editingBlogId && (
                    <button
                      type="button"
                      onClick={() => {
                        resetBlogForm();
                        setBlogSuccess(null);
                      }}
                      className="rounded-lg border border-slate-300 hover:border-[#1A252E] px-3.5 py-1.5 text-xs font-semibold text-[#1A252E] cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <form onSubmit={handleBlogSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    <div className="md:col-span-2">
                      <label htmlFor="admin-blog-title" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Article Title*
                      </label>
                      <input
                        id="admin-blog-title"
                        type="text"
                        value={blogTitle}
                        onChange={(e) => setBlogTitle(e.target.value)}
                        placeholder="e.g. Solar Courtyard Design Trends for Coastal Homes"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                      />
                      {blogErrors.title && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">{blogErrors.title}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="admin-blog-category" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Category*
                      </label>
                      <select
                        id="admin-blog-category"
                        value={blogCategory}
                        onChange={(e) => setBlogCategory(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                      >
                        <option value="Property">Property</option>
                        <option value="Modern Home">Modern Home</option>
                        <option value="Real Estate">Real Estate</option>
                        <option value="Bungalow">Bungalow</option>
                        <option value="Commercial">Commercial</option>
                      </select>
                      {blogErrors.category && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">{blogErrors.category}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="admin-blog-author" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Author*
                      </label>
                      <input
                        id="admin-blog-author"
                        type="text"
                        value={blogAuthor}
                        onChange={(e) => setBlogAuthor(e.target.value)}
                        placeholder="Sajith Lexmo"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                      />
                      {blogErrors.author && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">{blogErrors.author}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="admin-blog-readtime" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Read Time
                      </label>
                      <input
                        id="admin-blog-readtime"
                        type="text"
                        value={blogReadTime}
                        onChange={(e) => setBlogReadTime(e.target.value)}
                        placeholder="5 min read"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                      />
                    </div>

                    <div className="md:col-span-3">
                      <label htmlFor="admin-blog-tags" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Tags (comma-separated)
                      </label>
                      <input
                        id="admin-blog-tags"
                        type="text"
                        value={blogTagsInput}
                        onChange={(e) => setBlogTagsInput(e.target.value)}
                        placeholder="Luxury, Architecture, Real Estate"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="admin-blog-excerpt" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                      Summary Excerpt*
                    </label>
                    <textarea
                      id="admin-blog-excerpt"
                      rows={2}
                      value={blogExcerpt}
                      onChange={(e) => setBlogExcerpt(e.target.value)}
                      placeholder="Short editorial summary displayed in the blog feed cards..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E] resize-none"
                    />
                    {blogErrors.excerpt && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">{blogErrors.excerpt}</p>
                    )}
                  </div>

                  {/* Cover Image Selection / Upload */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center pt-2 border-t border-slate-200">
                    <div className="lg:col-span-7 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#1A252E]">
                          Cover Image*
                        </span>
                        <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 hover:border-[#1A252E] px-3 py-1.5 text-xs font-semibold text-[#1A252E] cursor-pointer">
                          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Upload Cover</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/gif"
                            onChange={handleBlogCoverUpload}
                            className="sr-only"
                          />
                        </label>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {PRESET_GALLERY_PHOTOS.map((preset) => (
                          <button
                            key={preset.src}
                            type="button"
                            onClick={() => setBlogImage(preset.src)}
                            className={`text-[11px] rounded-lg border px-2.5 py-1 cursor-pointer ${
                              blogImage === preset.src
                                ? 'bg-[#1A252E] text-white border-[#1A252E]'
                                : 'bg-slate-50 text-[#1A252E] border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {preset.caption}
                          </button>
                        ))}
                      </div>
                      {blogErrors.image && (
                        <p role="alert" className="text-xs text-rose-600">{blogErrors.image}</p>
                      )}
                    </div>

                    <div className="lg:col-span-5 relative h-32 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                      <Image
                        src={blogImage}
                        alt="Blog cover preview"
                        fill
                        sizes="360px"
                        unoptimized={blogImage.startsWith('data:')}
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Unified WYSIWYG Editor */}
                  <div className="space-y-2 pt-2 border-t border-slate-200">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#1A252E]">
                        Unified Article Content (WYSIWYG Editor)*
                      </span>
                      <span className="text-[11px] text-[#4A5E6D]">
                        Supports font changes, size, bold, italic, quotes, lists &amp; inline images
                      </span>
                    </div>

                    <BlogWysiwygEditor
                      value={blogContentHtml}
                      onChange={setBlogContentHtml}
                    />
                    {blogErrors.contentHtml && (
                      <p role="alert" className="text-xs text-rose-600">{blogErrors.contentHtml}</p>
                    )}
                  </div>

                  {blogSuccess && (
                    <p
                      role="status"
                      className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-emerald-800 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{blogSuccess}</span>
                    </p>
                  )}

                  <div className="flex justify-end gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#1A252E] hover:bg-[#273642] text-white font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#EED37E]" aria-hidden="true" />
                      <span>{editingBlogId ? 'Update Blog Article' : 'Publish Blog Article'}</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Published Blogs List */}
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
                <h2 className="font-display text-xl font-bold text-[#1A252E]">
                  All Published Blogs ({store.blogs.length})
                </h2>

                <div className="space-y-3">
                  {store.blogs.map((post) => (
                    <div
                      key={post.id}
                      className="rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4 min-w-0 flex-1">
                        <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-slate-200 shrink-0">
                          <Image
                            src={post.image}
                            alt={post.imageAlt}
                            fill
                            sizes="64px"
                            unoptimized={post.image.startsWith('data:')}
                            referrerPolicy="no-referrer"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="font-display text-base font-bold text-[#1A252E] truncate">
                            {post.title}
                          </div>
                          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#4A5E6D] mt-0.5 tabular-nums">
                            <span className="font-semibold text-[#1A252E]">{post.category}</span>
                            <span>·</span>
                            <span>By {post.author}</span>
                            <span>·</span>
                            <span>{post.date}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditBlogClick(post)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 hover:border-[#1A252E] px-3 py-1.5 text-xs font-semibold text-[#1A252E] cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </button>

                        <Link
                          href={`/blogs/${post.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 hover:border-[#1A252E] px-3 py-1.5 text-xs font-semibold text-[#1A252E]"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>View</span>
                        </Link>

                        <button
                          type="button"
                          onClick={() => {
                            if (editingBlogId === post.id) resetBlogForm();
                            store.deleteBlog(post.id);
                          }}
                          aria-label={`Delete ${post.title}`}
                          className="w-8 h-8 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. REVIEW SECTION */}
          {activeTab === 'review' && (
            <div className="space-y-8">
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="font-display text-xl font-bold text-[#1A252E]">
                    Add Client Review
                  </h2>
                  <p className="text-xs text-[#4A5E6D] mt-1">
                    Add verified client reviews with star ratings and descriptions shown in homepage testimonials.
                  </p>
                </div>

                <form onSubmit={handleAddReview} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="admin-rev-name" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Client Name*
                      </label>
                      <input
                        id="admin-rev-name"
                        type="text"
                        value={revName}
                        onChange={(e) => setRevName(e.target.value)}
                        placeholder="e.g. Nadia Perera"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                      />
                      {revErrors.name && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">{revErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Review Star Rating*
                      </span>
                      <div className="flex items-center gap-1.5 h-10">
                        {[1, 2, 3, 4, 5].map((starVal) => (
                          <button
                            key={starVal}
                            type="button"
                            onClick={() => setRevRating(starVal)}
                            aria-label={`Set ${starVal} star rating`}
                            className="p-1 cursor-pointer"
                          >
                            <Star
                              className={`w-6 h-6 ${
                                starVal <= revRating
                                  ? 'fill-[#D9A726] text-[#D9A726]'
                                  : 'text-slate-300'
                              }`}
                            />
                          </button>
                        ))}
                        <span className="ml-2 text-xs font-semibold text-[#4A5E6D] tabular-nums">
                          {revRating} / 5 Stars
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="admin-rev-desc" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                      Description*
                    </label>
                    <textarea
                      id="admin-rev-desc"
                      rows={4}
                      value={revDescription}
                      onChange={(e) => setRevDescription(e.target.value)}
                      placeholder="Write the client review quote..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E] resize-none"
                    />
                    {revErrors.description && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">{revErrors.description}</p>
                    )}
                  </div>

                  {revSuccess && (
                    <p
                      role="status"
                      className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-emerald-800 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{revSuccess}</span>
                    </p>
                  )}

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#1A252E] hover:bg-[#273642] text-white font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#EED37E]" aria-hidden="true" />
                      <span>Publish Review</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Reviews List */}
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
                <h2 className="font-display text-xl font-bold text-[#1A252E]">
                  Published Client Reviews ({store.testimonials.length})
                </h2>

                <div className="space-y-3">
                  {store.testimonials.map((t) => {
                    const isCustom = store.customReviews.some((cr) => cr.id === t.id);
                    return (
                      <div
                        key={t.id}
                        className="rounded-xl border border-slate-200 p-4 flex items-start justify-between gap-4"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-3">
                            <span className="font-display text-sm font-bold text-[#1A252E]">
                              {t.clientName}
                            </span>
                            <span className="flex items-center gap-0.5">
                              {Array.from({ length: 5 }).map((_, idx) => (
                                <Star
                                  key={idx}
                                  className={`w-3.5 h-3.5 ${
                                    idx < t.rating
                                      ? 'fill-[#D9A726] text-[#D9A726]'
                                      : 'text-slate-300'
                                  }`}
                                  aria-hidden="true"
                                />
                              ))}
                            </span>
                          </div>
                          <p className="text-sm text-[#4A5E6D] leading-relaxed">{t.quote}</p>
                        </div>

                        {isCustom && (
                          <button
                            type="button"
                            onClick={() => store.deleteCustomReview(t.id)}
                            aria-label={`Delete review by ${t.clientName}`}
                            className="w-8 h-8 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 flex items-center justify-center shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 4. SETTING SECTION */}
          {activeTab === 'setting' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Contact & Social Media Settings */}
              <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="font-display text-xl font-bold text-[#1A252E]">
                    Site Contact & Social Media Settings
                  </h2>
                  <p className="text-xs text-[#4A5E6D] mt-1">
                    Update office address, phone numbers, and social media icons/URLs reflected across the public site.
                  </p>
                </div>

                <form onSubmit={handleSaveSettings} noValidate className="space-y-5">
                  <div>
                    <label htmlFor="set-address" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                      Office Address*
                    </label>
                    <input
                      id="set-address"
                      type="text"
                      value={settingsAddress}
                      onChange={(e) => {
                        setAddressDraft(e.target.value);
                        setSettingsSaved(false);
                      }}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                    />
                    {settingsErrors.address && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">{settingsErrors.address}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="set-phone1" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Primary Phone Number*
                      </label>
                      <input
                        id="set-phone1"
                        type="text"
                        value={settingsPhone1}
                        onChange={(e) => {
                          setPhone1Draft(e.target.value);
                          setSettingsSaved(false);
                        }}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#1A252E]"
                      />
                    </div>
                    <div>
                      <label htmlFor="set-phone2" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                        Secondary Phone Number
                      </label>
                      <input
                        id="set-phone2"
                        type="text"
                        value={settingsPhone2}
                        onChange={(e) => {
                          setPhone2Draft(e.target.value);
                          setSettingsSaved(false);
                        }}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#1A252E]"
                      />
                    </div>
                  </div>
                  {settingsErrors.phones && (
                    <p role="alert" className="text-xs text-rose-600">{settingsErrors.phones}</p>
                  )}

                  {/* Social Media Links + Icon Selector */}
                  <div className="space-y-3 pt-2 border-t border-slate-200">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#1A252E]">
                        Social Media Links & Icons
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSocialsDraft([
                            ...settingsSocials,
                            {
                              id: `soc-${Date.now()}`,
                              label: 'LinkedIn',
                              icon: 'linkedin',
                              url: 'https://linkedin.com',
                            },
                          ])
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 hover:border-[#1A252E] px-2.5 py-1 text-xs font-semibold text-[#1A252E] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add Link</span>
                      </button>
                    </div>

                    <div className="space-y-3">
                      {settingsSocials.map((soc, idx) => (
                        <div
                          key={soc.id}
                          className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-3 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
                        >
                          <div className="sm:col-span-4 flex items-center gap-2">
                            <span className="w-9 h-9 rounded-lg bg-[#1A252E] text-[#EED37E] flex items-center justify-center shrink-0">
                              <SocialIcon name={soc.icon} className="w-4 h-4" />
                            </span>
                            <select
                              aria-label={`Select social icon ${idx + 1}`}
                              value={soc.icon}
                              onChange={(e) => {
                                const iconVal = e.target.value as SocialIconName;
                                setSocialsDraft(
                                  settingsSocials.map((item, i) =>
                                    i === idx ? { ...item, icon: iconVal, label: iconVal.charAt(0).toUpperCase() + iconVal.slice(1) } : item
                                  )
                                );
                                setSettingsSaved(false);
                              }}
                              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium focus:outline-none focus:border-[#1A252E]"
                            >
                              {SOCIAL_ICON_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="sm:col-span-7">
                            <input
                              type="url"
                              aria-label={`Social media URL ${idx + 1}`}
                              value={soc.url}
                              onChange={(e) => {
                                const val = e.target.value;
                                setSocialsDraft(
                                  settingsSocials.map((item, i) => (i === idx ? { ...item, url: val } : item))
                                );
                                setSettingsSaved(false);
                              }}
                              placeholder="https://..."
                              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:outline-none focus:border-[#1A252E]"
                            />
                          </div>

                          <div className="sm:col-span-1 flex justify-end">
                            <button
                              type="button"
                              onClick={() =>
                                setSocialsDraft(settingsSocials.filter((_, i) => i !== idx))
                              }
                              aria-label={`Remove social link ${soc.label}`}
                              className="w-8 h-8 rounded-lg text-rose-600 hover:bg-rose-100 flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {settingsSaved && (
                    <p
                      role="status"
                      className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-emerald-800 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Public contact details and social media icons updated.</span>
                    </p>
                  )}

                  <button
                    type="submit"
                    className="rounded-xl bg-[#1A252E] hover:bg-[#273642] text-white font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
                  >
                    Save Site Settings
                  </button>
                </form>
              </div>

              {/* Change Password Card */}
              <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="font-display text-xl font-bold text-[#1A252E] flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#1A252E]" aria-hidden="true" />
                    <span>Change Password</span>
                  </h2>
                  <p className="text-xs text-[#4A5E6D] mt-1">
                    Update the administrator sign-in password for {store.adminEmail}.
                  </p>
                </div>

                <form onSubmit={handlePasswordSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="pw-current" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                      Current Password*
                    </label>
                    <input
                      id="pw-current"
                      type="password"
                      value={currentPassword}
                      onChange={(e) => {
                        setCurrentPassword(e.target.value);
                        setPwSaved(false);
                      }}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                    />
                    {pwErrors.currentPassword && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {pwErrors.currentPassword}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="pw-new" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                      New Password*
                    </label>
                    <input
                      id="pw-new"
                      type="password"
                      value={newPassword}
                      onChange={(e) => {
                        setNewPassword(e.target.value);
                        setPwSaved(false);
                      }}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                    />
                    {pwErrors.newPassword && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">{pwErrors.newPassword}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="pw-confirm" className="block text-xs font-semibold text-[#1A252E] mb-1.5">
                      Confirm New Password*
                    </label>
                    <input
                      id="pw-confirm"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setPwSaved(false);
                      }}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A252E]"
                    />
                    {pwErrors.confirmPassword && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {pwErrors.confirmPassword}
                      </p>
                    )}
                  </div>

                  {pwSaved && (
                    <p
                      role="status"
                      className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-emerald-800 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Password updated. Use your new password next time you sign in.</span>
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#1A252E] hover:bg-[#273642] text-white font-semibold text-sm py-3 transition-colors cursor-pointer"
                  >
                    Update Password
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
