import test from 'node:test';
import assert from 'node:assert/strict';
import {
  nextCarouselIndex,
  prevCarouselIndex,
  getCarouselWindow,
  getLatestProperties,
  formatPropertyPrice,
  validateEmailAddress,
  validateVisitBooking,
  validateContactInquiry,
  filterBlogPosts,
  getBlogCategoriesWithCounts,
  getPopularBlogTags,
  getAdjacentBlogPosts,
  validateBlogComment,
  getPropertyPriceBounds,
  getUniquePropertyLocations,
  filterAndSortProperties,
  validateOwnerInquiry,
  validatePropertyReview,
  ADMIN_EMAIL,
  INITIAL_ADMIN_PASSWORD,
  authenticateAdmin,
  validateAdminPropertyInput,
  validateAdminReviewInput,
  validatePasswordChange,
  validateAdminSettings,
  validateAdminBlogInput,
} from './realar-logic';
import {
  getUnifiedBlogHtml,
  isSafeRichImageUrl,
  parseRichHtmlToNodes,
  sanitizeRichHtml,
  stripRichHtmlToPlainText,
} from './rich-text';
import { SITE_CONTENT } from './site-data';

test('carousel navigation wraps cleanly forward and backward', () => {
  assert.equal(nextCarouselIndex(0, 3), 1);
  assert.equal(nextCarouselIndex(2, 3), 0);
  assert.equal(prevCarouselIndex(0, 3), 2);
  assert.equal(prevCarouselIndex(1, 3), 0);
});

test('getCarouselWindow returns circular window of requested size', () => {
  const items = ['A', 'B', 'C', 'D'];
  assert.deepEqual(getCarouselWindow(items, 2, 3), ['C', 'D', 'A']);
  assert.deepEqual(getCarouselWindow(items, 0, 2), ['A', 'B']);
});

test('getLatestProperties returns exactly 4 latest properties sorted descending', () => {
  const latest = getLatestProperties(SITE_CONTENT.properties, 4);
  assert.equal(latest.length, 4);
  assert.equal(latest[0].code, 'ID-2056');
  assert.equal(latest[3].code, 'ID-79');
});

test('formatPropertyPrice formats USD without decimals', () => {
  assert.equal(formatPropertyPrice(1850000), '$1,850,000');
  assert.equal(formatPropertyPrice(890000), '$890,000');
});

test('validateEmailAddress rejects blank or malformed emails and accepts valid ones', () => {
  assert.equal(validateEmailAddress('').valid, false);
  assert.equal(validateEmailAddress('invalid-email').valid, false);
  assert.equal(validateEmailAddress('client@realar.com').valid, true);
});

test('validateVisitBooking validates required fields accurately', () => {
  const bad = validateVisitBooking({ name: '', email: 'bad', preferredDate: '' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.preferredDate);

  const good = validateVisitBooking({
    name: 'Brooklyn Simmons',
    email: 'brooklyn@studio.com',
    preferredDate: '2026-12-20',
  });
  assert.equal(good.valid, true);
});

test('validateContactInquiry validates name, email, service, and message', () => {
  const invalid = validateContactInquiry({
    name: ' ',
    email: 'not-an-email',
    service: '',
    message: 'hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.service);
  assert.ok(invalid.errors.message);

  const valid = validateContactInquiry({
    name: 'Marcus Sterling',
    email: 'marcus@sterling.com',
    service: 'Real Estate',
    message: 'Interested in scheduling a private tour next Tuesday.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('filterBlogPosts filters by query, category, and tag cleanly', () => {
  const all = filterBlogPosts(SITE_CONTENT.blogs, {});
  assert.equal(all.length, 5);

  const byCat = filterBlogPosts(SITE_CONTENT.blogs, { category: 'Bungalow' });
  assert.equal(byCat.length, 1);
  assert.equal(byCat[0].id, 'blog-4');

  const byTag = filterBlogPosts(SITE_CONTENT.blogs, { tag: 'Sale' });
  assert.equal(byTag.length, 2);

  const byQuery = filterBlogPosts(SITE_CONTENT.blogs, { query: 'solar' });
  assert.ok(byQuery.length >= 2);
});

test('getBlogCategoriesWithCounts and getPopularBlogTags compute expected summaries', () => {
  const cats = getBlogCategoriesWithCounts(SITE_CONTENT.blogs);
  assert.equal(cats.length, 5);
  assert.ok(cats.some((c) => c.category === 'Property' && c.count === 1));

  const tags = getPopularBlogTags(SITE_CONTENT.blogs);
  assert.ok(tags.includes('Luxury'));
  assert.ok(tags.includes('Real Estate'));
});

test('getAdjacentBlogPosts wraps seamlessly around the post array', () => {
  const adjFirst = getAdjacentBlogPosts(SITE_CONTENT.blogs, 'blog-1');
  assert.equal(adjFirst.prev?.id, 'blog-5');
  assert.equal(adjFirst.next?.id, 'blog-2');
});

test('validateBlogComment rejects incomplete fields and accepts valid comments', () => {
  const bad = validateBlogComment({ name: '', email: 'x', comment: 'no' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.comment);

  const good = validateBlogComment({
    name: 'Amara Chen',
    email: 'amara@atelier.com',
    comment: 'Really insightful architectural solar orientation breakdown.',
  });
  assert.equal(good.valid, true);
});

test('getPropertyPriceBounds and getUniquePropertyLocations derive catalog metadata', () => {
  const bounds = getPropertyPriceBounds(SITE_CONTENT.properties);
  assert.equal(bounds.min, 1120000);
  assert.equal(bounds.max, 2350000);

  const locations = getUniquePropertyLocations(SITE_CONTENT.properties);
  assert.equal(locations.length, 5);
  assert.ok(locations.includes('Carmel Highlands, California'));
});

test('filterAndSortProperties filters by location, price range, rating, and sorts cleanly', () => {
  const all = filterAndSortProperties(SITE_CONTENT.properties, {});
  assert.equal(all.length, 5);

  const byLocation = filterAndSortProperties(SITE_CONTENT.properties, {
    location: 'Santa Barbara, California',
  });
  assert.equal(byLocation.length, 1);
  assert.equal(byLocation[0].id, 'prop-81');

  const byPriceRange = filterAndSortProperties(SITE_CONTENT.properties, {
    minPrice: 1200000,
    maxPrice: 1700000,
  });
  assert.equal(byPriceRange.length, 2);

  const sortedAsc = filterAndSortProperties(SITE_CONTENT.properties, {
    sortBy: 'price-asc',
  });
  assert.equal(sortedAsc[0].price, 1120000);
  assert.equal(sortedAsc[sortedAsc.length - 1].price, 2350000);

  const fiveStar = filterAndSortProperties(SITE_CONTENT.properties, {
    minRating: 5,
  });
  assert.equal(fiveStar.length, 3);
});

test('validateOwnerInquiry and validatePropertyReview catch invalid inputs and accept valid submissions', () => {
  const badInquiry = validateOwnerInquiry({ name: '', email: 'x', message: 'hi' });
  assert.equal(badInquiry.valid, false);
  assert.ok(badInquiry.errors.name);
  assert.ok(badInquiry.errors.email);
  assert.ok(badInquiry.errors.message);

  const goodInquiry = validateOwnerInquiry({
    name: 'Elena Vance',
    email: 'elena@studio.com',
    message: 'Would like to schedule a walkthrough this Friday afternoon.',
  });
  assert.equal(goodInquiry.valid, true);

  const badReview = validatePropertyReview({ author: 'A', rating: 0, comment: 'ok' });
  assert.equal(badReview.valid, false);

  const goodReview = validatePropertyReview({
    author: 'Marcus Sterling',
    rating: 5,
    comment: 'Superb travertine detailing and unobstructed coastal daylight.',
  });
  assert.equal(goodReview.valid, true);
});

test('authenticateAdmin validates hardcoded admin account and respects updated passwords', () => {
  assert.equal(authenticateAdmin(ADMIN_EMAIL, INITIAL_ADMIN_PASSWORD).valid, true);
  assert.equal(authenticateAdmin('SAJITH.LEXMO@GMAIL.COM', INITIAL_ADMIN_PASSWORD).valid, true);
  assert.equal(authenticateAdmin(ADMIN_EMAIL, 'wrongpass').valid, false);
  assert.equal(authenticateAdmin('other@realar.com', INITIAL_ADMIN_PASSWORD).valid, false);
  assert.equal(authenticateAdmin(ADMIN_EMAIL, 'NewPass@2026', 'NewPass@2026').valid, true);
});

test('validateAdminPropertyInput validates required architectural property fields', () => {
  const bad = validateAdminPropertyInput({
    name: '',
    category: '',
    type: '',
    status: '',
    beds: 0,
    baths: 0,
    location: '',
    price: 0,
    galleryCount: 0,
    floorPlanImage: '',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.gallery);
  assert.ok(bad.errors.floorPlanImage);

  const good = validateAdminPropertyInput({
    name: 'Pacific Cliff Villa',
    category: 'Villa',
    type: 'Residential',
    status: 'For Sale',
    beds: 4,
    baths: 3,
    location: 'Malibu, California',
    price: 2150000,
    galleryCount: 2,
    floorPlanImage: '/images/eco_solar_residence_1796794161626.jpg',
  });
  assert.equal(good.valid, true);
});

test('validateAdminReviewInput, validateAdminSettings, and validatePasswordChange validate admin actions', () => {
  assert.equal(validateAdminReviewInput({ name: 'A', rating: 0, description: 'short' }).valid, false);
  assert.equal(
    validateAdminReviewInput({
      name: 'Nadia Perera',
      rating: 5,
      description: 'Quiet stone courtyard and responsive brokerage support.',
    }).valid,
    true
  );

  assert.equal(validateAdminSettings({ address: '', phones: [] }).valid, false);
  assert.equal(
    validateAdminSettings({
      address: '450 Marine Parade, San Diego, USA',
      phones: ['+01 555 234 9000'],
    }).valid,
    true
  );

  const pwBad = validatePasswordChange(
    { currentPassword: 'wrong', newPassword: '123', confirmPassword: '456' },
    INITIAL_ADMIN_PASSWORD
  );
  assert.equal(pwBad.valid, false);
  assert.ok(pwBad.errors.currentPassword);
  assert.ok(pwBad.errors.newPassword);
  assert.ok(pwBad.errors.confirmPassword);

  const pwGood = validatePasswordChange(
    {
      currentPassword: INITIAL_ADMIN_PASSWORD,
      newPassword: 'Realar@2027',
      confirmPassword: 'Realar@2027',
    },
    INITIAL_ADMIN_PASSWORD
  );
  assert.equal(pwGood.valid, true);
});

test('rich-text sanitizer blocks dangerous scripts/urls while preserving fonts, italic, bold, and safe images', () => {
  const dirty =
    '<h2>Heading</h2><script>alert(1)</script><p onclick="evil()">Hello <b style="font-family: Georgia; font-size: 22px">Bold</b> <i>Italic</i></p><img src="javascript:alert(1)" /><img src="/images/hero_modern_villa_1796794162444.jpg" alt="Villa" /><img src="data:image/svg+xml;base64,PHN2Zz4=" />';
  const cleaned = sanitizeRichHtml(dirty);
  assert.equal(cleaned.includes('<script'), false);
  assert.equal(cleaned.includes('onclick'), false);
  assert.equal(cleaned.includes('javascript:'), false);
  assert.equal(cleaned.includes('image/svg+xml'), false);
  assert.ok(cleaned.includes('<strong') && cleaned.includes('Bold</strong>'));
  assert.ok(cleaned.includes('<em>Italic</em>'));
  assert.ok(cleaned.includes('Georgia'));
  assert.ok(cleaned.includes('/images/hero_modern_villa_1796794162444.jpg'));

  const nodes = parseRichHtmlToNodes(cleaned);
  assert.ok(nodes.length >= 3);
  assert.equal(isSafeRichImageUrl('/images/eco_solar_residence_1796794161626.jpg'), true);
  assert.equal(isSafeRichImageUrl('javascript:alert(1)'), false);
  assert.equal(isSafeRichImageUrl('data:image/svg+xml;base64,abc'), false);
});

test('getUnifiedBlogHtml unifies legacy blog sections and validateAdminBlogInput checks required fields', () => {
  const unified = getUnifiedBlogHtml(SITE_CONTENT.blogs[0]);
  assert.ok(unified.includes('<h2>'));
  assert.ok(unified.includes('<blockquote>'));
  assert.ok(unified.includes('<figure>'));
  assert.ok(unified.includes('<ol>'));
  assert.ok(stripRichHtmlToPlainText(unified).length > 50);

  const customUnified = getUnifiedBlogHtml({
    ...SITE_CONTENT.blogs[0],
    contentHtml: '<p><em>Custom WYSIWYG body content here.</em></p>',
  });
  assert.equal(customUnified, '<p><em>Custom WYSIWYG body content here.</em></p>');

  const badBlog = validateAdminBlogInput({
    title: 'Hi',
    category: '',
    author: '',
    excerpt: 'short',
    contentHtml: '<p>too short</p>',
    plainTextContent: 'too short',
    image: '',
  });
  assert.equal(badBlog.valid, false);
  assert.ok(badBlog.errors.title);
  assert.ok(badBlog.errors.contentHtml);

  const goodBlog = validateAdminBlogInput({
    title: 'Solar Courtyard Design Trends',
    category: 'Property',
    author: 'Sajith Lexmo',
    excerpt: 'Architectural daylighting and passive thermal mass strategies.',
    contentHtml: '<p>Full unified editorial content covering passive architecture.</p>',
    plainTextContent: 'Full unified editorial content covering passive architecture.',
    image: '/images/hero_modern_villa_1796794162444.jpg',
  });
  assert.equal(goodBlog.valid, true);
});

