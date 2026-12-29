import type { Tour } from '@/lib/data/tours';

type TourRef = Pick<Tour, 'tier' | 'slug'>;

const BEST_OF_CHINA: TourRef = { tier: 'discovery', slug: 'essentials' };
const CHINA_UNVEILED: TourRef = { tier: 'discovery', slug: 'china-unveiled' };
const NATURAL_CHINA: TourRef = { tier: 'signature', slug: 'landscapes' };
const LEGACY_OF_CHINA: TourRef = { tier: 'signature', slug: 'imperial-heritage' };
const SILK_ROAD: TourRef = { tier: 'signature', slug: 'silk-road' };

/** Group tours whose published route visits the place the article is about. */
const RELATED_TOURS: Record<string, TourRef[]> = {
  'forbidden-city-insider-tips': [BEST_OF_CHINA],
  'great-wall-trekking-guide': [BEST_OF_CHINA],
  'terracotta-warriors-history': [BEST_OF_CHINA],
  'why-silk-road-should-be-your-next-adventure': [SILK_ROAD],
  'avatar-mountains-zhangjiajie-guide': [CHINA_UNVEILED, NATURAL_CHINA],
  'yangtze-river-cruise-from-chongqing': [NATURAL_CHINA],
  'yangtze-river-cruise-journey': [NATURAL_CHINA],
  'chongqing-three-gorges-scenic': [NATURAL_CHINA],
  // Chongqing: China Unveiled spends two days there (Liziba, Cloud Eye, Hongyadong, Ciqikou).
  'liziba-monorail-chongqing-guide': [CHINA_UNVEILED, NATURAL_CHINA],
  'liziba-station-chongqing-guide': [CHINA_UNVEILED, NATURAL_CHINA],
  'chongqing-night-city-lights': [CHINA_UNVEILED, NATURAL_CHINA],
  'chongqing-nightlife-guide': [CHINA_UNVEILED, NATURAL_CHINA],
  'chongqing-hot-pot-guide': [CHINA_UNVEILED, NATURAL_CHINA],
  'how-many-days-in-chongqing': [CHINA_UNVEILED, NATURAL_CHINA],
  'hongyadong-chongqing': [CHINA_UNVEILED, NATURAL_CHINA],
  // Chongqing and Chengdu together: only Natural China stays in both.
  'chongqing-vs-chengdu': [NATURAL_CHINA, CHINA_UNVEILED],
  'chongqing-chengdu-itinerary-10-days': [NATURAL_CHINA, CHINA_UNVEILED],
  // Chengdu: both tours visit the panda base; only Natural China goes to Leshan.
  'chengdu-panda-sanctuary': [NATURAL_CHINA, LEGACY_OF_CHINA],
  'chengdu-panda-sanctuary-experience': [NATURAL_CHINA, LEGACY_OF_CHINA],
  'chengdu-panda-tour-new-zealand': [NATURAL_CHINA, LEGACY_OF_CHINA],
  'chengdu-panda-tours-new-zealand': [NATURAL_CHINA, LEGACY_OF_CHINA],
  'giant-pandas-chengdu-complete-guide': [NATURAL_CHINA, LEGACY_OF_CHINA],
  'chengdu-things-to-do': [NATURAL_CHINA, LEGACY_OF_CHINA],
  'chengdu-spicy-cuisine-culture': [NATURAL_CHINA, LEGACY_OF_CHINA],
  'sichuan-hot-pot-tradition': [NATURAL_CHINA, LEGACY_OF_CHINA],
  'leshan-giant-buddha-day-trip': [NATURAL_CHINA],
};

/** The article's tours that are on sale now, so a retired or sold-out tour is never linked. */
export function relatedToursForArticle(slug: string, tours: readonly Tour[]): Tour[] {
  return (RELATED_TOURS[slug] ?? []).flatMap((ref) =>
    tours.find((tour) => tour.destination === 'china' && tour.tier === ref.tier && tour.slug === ref.slug &&
      tour.isActive && !tour.soldOut) ?? []);
}
