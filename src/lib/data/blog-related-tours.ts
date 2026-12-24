import type { Tour } from '@/lib/data/tours';

type TourRef = Pick<Tour, 'tier' | 'slug'>;

const BEST_OF_CHINA: TourRef = { tier: 'discovery', slug: 'essentials' };
const CHINA_UNVEILED: TourRef = { tier: 'discovery', slug: 'china-unveiled' };
const NATURAL_CHINA: TourRef = { tier: 'signature', slug: 'landscapes' };
const SILK_ROAD: TourRef = { tier: 'signature', slug: 'silk-road' };

/** Group tours whose published route visits the place the post is about. */
const BLOG_RELATED_TOURS: Record<string, TourRef[]> = {
  'forbidden-city-insider-tips': [BEST_OF_CHINA],
  'great-wall-trekking-guide': [BEST_OF_CHINA],
  'terracotta-warriors-history': [BEST_OF_CHINA],
  'why-silk-road-should-be-your-next-adventure': [SILK_ROAD],
  'avatar-mountains-zhangjiajie-guide': [CHINA_UNVEILED, NATURAL_CHINA],
  'yangtze-river-cruise-from-chongqing': [NATURAL_CHINA],
  'yangtze-river-cruise-journey': [NATURAL_CHINA],
};

/** The post's tours that are on sale now, so a retired or sold-out tour is never linked. */
export function relatedToursForBlog(postSlug: string, tours: readonly Tour[]): Tour[] {
  return (BLOG_RELATED_TOURS[postSlug] ?? []).flatMap((ref) =>
    tours.find((tour) => tour.destination === 'china' && tour.tier === ref.tier && tour.slug === ref.slug &&
      tour.isActive && !tour.soldOut) ?? []);
}
