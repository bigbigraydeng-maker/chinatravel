import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site';
import {
  faqPlanningYourChinaTrip,
  faqBeijingTravel,
  faqGreatWall,
  faqTourPlanning,
  faqVisaRequirements,
  faqBestTimeTravel,
} from '@/lib/data/faq-pages';
import { destinations } from '@/lib/data/tours';
import { getPublishedActiveTours, getPublishedToursByDestinationAndTier } from '@/lib/data/published-tour-catalog';
import { getAllCities } from '@/lib/data/cities';
import { getAllPlayQuizSlugs } from '@/lib/data/play-quizzes';
import { getAllGuides } from '@/lib/data/guides';
import { getAllBlogPosts } from '@/lib/data/blogs';
import { isDelistedUrl } from '@/lib/data/delisted-tours';

const SITE = getSiteUrl();

// All static routes with their priority and change frequency
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date().toISOString();

  // ── Core pages ──────────────────────────────────────────────────────────
  const campaignOctober2026: MetadataRoute.Sitemap = [
    `${SITE}/campaigns/spotlight`,
  ].map((url) => ({
    url,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.65,
  }));

  const corePages: MetadataRoute.Sitemap = [
    { url: SITE, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE}/tours`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE}/tours/china`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE}/china-tours`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE}/tailor-made`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/travel-tools`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/terms-and-conditions`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/about/asian-escapes`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/agents`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/site-map`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE}/guide`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/experts/baker-gu`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/experts/lisa-li`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/campaigns/best-of-china`, lastModified: now, changeFrequency: 'weekly', priority: 0.65 },
    { url: `${SITE}/best-china-tours`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/china-tours-for-seniors`, lastModified: now, changeFrequency: 'monthly', priority: 0.65 },
    { url: `${SITE}/chongqing-tours`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/privacy-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE}/destination-matcher`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/local-food-guide`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/seasonal-guide`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/trip-planner`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/tools/cost-calculator`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ];

  // ── Phase 1 SEO Hub pages ────────────────────────────────────────────────
  const hubPages: MetadataRoute.Sitemap = [
    'beijing-tours',
    'xian-tours',
    'shanghai-tours',
    'chengdu-tours',
    'guilin-tours',
    'zhangjiajie-tours',
    'yunnan-tours',
    'china-tours-from-new-zealand',
    'china-tours-from-auckland',
    'best-time-to-visit-china',
    'china-visa-guide-for-new-zealanders',
    'china-travel-specialists-nz',
    'small-group-china-tours',
    'chengdu-panda-sanctuary',
    'hongyadong-chongqing',
  ].map((slug) => ({
    url: `${SITE}/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // ── Discovery Guides (Product dimension) ───────────────────────────────
  const discoveryGuides: MetadataRoute.Sitemap = [
    'beijing-xian-discovery-guide',
    'shanghai-surroundings-discovery-guide',
    'chongqing-chengdu-discovery-guide',
  ].map((slug) => ({
    url: `${SITE}/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // ── Destination and landmark guides ─────────────────────────────────────
  // Derived from the guide database so newly published guides cannot become
  // orphan pages. Discovery guides are already listed above at higher priority.
  const guidePages: MetadataRoute.Sitemap = getAllGuides()
    .filter((guide) => !guide.slug.endsWith('-discovery-guide'))
    .map((guide) => ({
    url: `${SITE}/${guide.slug}`,
    lastModified: guide.updatedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // ── Tour tier pages (/tours/china/discovery …) ──────────────────────────
  // The category page of one tier, which every tour page breadcrumbs to. Derived from the
  // destination data (China only, like the tour pages below) and only for tiers that currently
  // have an active tour, so an empty tier cannot become a thin sitemap entry. The retired tours
  // 301 to /tours/china/discovery, so search engines must be able to find that page here.
  const chinaTiers = destinations
    .filter((destination) => destination.slug === 'china')
    .flatMap((destination) => destination.tiers.map((tier) => tier.slug));
  const tierAvailability = await Promise.all(chinaTiers.map(async (tier) => ({
    tier,
    hasTours: (await getPublishedToursByDestinationAndTier('china', tier)).length > 0,
  })));
  const tierPages: MetadataRoute.Sitemap = tierAvailability
    .filter(({ hasTours }) => hasTours)
    .map(({ tier }) => ({
      url: `${SITE}/tours/china/${tier}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

  // ── Tour pages ──────────────────────────────────────────────────────────
  // 从 tours.ts 派生,不再手写 slug 列表。手写列表会和数据漂移 ——
  // 曾经出现过 isActive:false 的产品仍留在 sitemap 里,成为站内无入口的孤儿页。
  const tourSlugs: MetadataRoute.Sitemap = (await getPublishedActiveTours())
    .filter((tour) => tour.destination === 'china')
    .map((tour) => ({
      url: `${SITE}/tours/china/${tour.tier}/${tour.slug}`,
      lastModified: tour.updatedAt || now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    }));

  // ── Phase 3: FAQ Pages ─────────────────────────────────────────────────────
  const faqPages: MetadataRoute.Sitemap = [
    { url: `${SITE}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...[
      faqPlanningYourChinaTrip,
      faqBeijingTravel,
      faqGreatWall,
      faqTourPlanning,
      faqVisaRequirements,
      faqBestTimeTravel,
    ].map((faq) => ({
      url: `${SITE}/faq/${faq.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
  ];

  // ── Explore city guides ──────────────────────────────────────────────────
  const explorePages: MetadataRoute.Sitemap = [
    { url: `${SITE}/explore`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    ...getAllCities().map((city) => ({
      url: `${SITE}/explore/${city.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.55,
    })),
  ];

  // ── Play quizzes ─────────────────────────────────────────────────────────
  const playPages: MetadataRoute.Sitemap = [
    { url: `${SITE}/play`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    ...getAllPlayQuizSlugs().map((slug) => ({
      url: `${SITE}/play/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.45,
    })),
  ];

  // ── Blog posts ──────────────────────────────────────────────────────────
  const blogPages: MetadataRoute.Sitemap = getAllBlogPosts()
    // A post whose canonical is another page must not be submitted as a page of its own.
    .filter((post) => !post.canonicalPath)
    .map((post) => ({
      url: `${SITE}/blog/${post.slug}`,
      lastModified: post.publishedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));

  return [...corePages, ...campaignOctober2026, ...hubPages, ...discoveryGuides, ...guidePages, ...faqPages, ...explorePages, ...playPages, ...tierPages, ...tourSlugs, ...blogPages]
    .filter((entry) => !isDelistedUrl(entry.url));
}
