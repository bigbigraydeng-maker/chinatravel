/**
 * Data behind the clickable map and the grouped list on /guide.
 *
 * The two coastline drawings in public/images/guides/map/ are static files cut
 * with the same MapView windows as below, so a pin lands in the right place
 * from its coordinates alone. Labels are placed by hand: several cities sit
 * closer together than a 44px tap target. After adding or moving one, check
 * overlaps in a browser at 320, 390, 768, 1024 and 1280 px.
 *
 * Coordinates are [latitude, longitude]; Wikipedia and Wikidata agree on each
 * to within a few kilometres (Dali and Lijiang are the old towns). lib/itinerary-map/city-geo-coordinates.ts is 9 to
 * 19 km out for Xi'an, Chengdu, Kunming and Dali, so it is not reused here.
 */

export interface MapView {
  width: number;
  height: number;
  /** Longitude at the left and right edges. */
  west: number;
  east: number;
  /** Latitude at the top edge of the uncropped drawing. */
  north: number;
  /** Units cropped off the top of the drawing. */
  cropTop: number;
  image: string;
}

export type MapViewName = 'desktop' | 'mobile';

export const MAP_VIEWS: Record<MapViewName, MapView> = {
  desktop: {
    width: 700,
    height: 638,
    west: 93.5,
    east: 126,
    north: 43,
    cropTop: 0,
    image: '/images/guides/map/china-coastline-desktop-v1.svg',
  },
  mobile: {
    width: 358,
    height: 322,
    west: 92,
    east: 129,
    north: 50,
    cropTop: 78,
    image: '/images/guides/map/china-coastline-mobile-v1.svg',
  },
};

const mercatorY = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));

/** Web Mercator position of a place inside a map window, in the window's own units. */
export function projectToMap([lat, lon]: readonly [number, number], view: MapView): { x: number; y: number } {
  const scale = view.width / (((view.east - view.west) * Math.PI) / 180);
  return {
    x: ((lon - view.west) / (view.east - view.west)) * view.width,
    y: scale * (mercatorY(view.north) - mercatorY(lat)) - view.cropTop,
  };
}

export interface MapCity {
  id: string;
  name: string;
  blurb: string;
  coords: readonly [number, number];
  /** Centre of the city's label in each map window. */
  label: Record<MapViewName, readonly [number, number]>;
  guideSlugs: string[];
  /** Short stays to offer where there is no guide to read yet. */
  stays?: { name: string; href: string }[];
  /** Defaults to the first guide's hero image. */
  image?: string;
}

export const MAP_CITIES: MapCity[] = [
  {
    id: 'beijing',
    name: 'Beijing',
    blurb: 'China’s capital, with the Great Wall, the Forbidden City and the Temple of Heaven.',
    coords: [39.9067, 116.3975],
    label: { desktop: [490, 65], mobile: [243, 39] },
    guideSlugs: ['beijing-travel-guide', 'great-wall-travel-guide', 'forbidden-city-travel-guide', 'temple-of-heaven-travel-guide'],
  },
  {
    id: 'xian',
    name: 'Xi’an',
    blurb: 'An ancient capital, home to the Terracotta Warriors and a complete historic city wall.',
    coords: [34.2611, 108.9422],
    label: { desktop: [323, 218], mobile: [140, 107] },
    guideSlugs: ['xian-travel-guide', 'terracotta-warriors-travel-guide', 'xian-city-wall-travel-guide', 'big-wild-goose-pagoda-travel-guide'],
  },
  {
    id: 'shanghai',
    name: 'Shanghai',
    blurb: 'China’s largest city, where the historic Bund faces the towers of Pudong.',
    coords: [31.2325, 121.4692],
    label: { desktop: [645, 343], mobile: [312, 196] },
    guideSlugs: ['shanghai-travel-guide', 'the-bund-travel-guide', 'yu-garden-travel-guide'],
  },
  {
    id: 'suzhou',
    name: 'Suzhou',
    blurb: 'Classical gardens and canals, about 100 km west of Shanghai.',
    coords: [31.3, 120.6194],
    label: { desktop: [586, 294], mobile: [318, 142] },
    guideSlugs: ['suzhou-travel-guide'],
  },
  {
    id: 'hangzhou',
    name: 'Hangzhou',
    blurb: 'West Lake, with its causeways, temples and gardens.',
    coords: [30.267, 120.153],
    label: { desktop: [536, 367], mobile: [221, 116] },
    guideSlugs: ['hangzhou-travel-guide', 'west-lake-travel-guide'],
  },
  {
    id: 'chengdu',
    name: 'Chengdu',
    blurb: 'Teahouses, spicy food and giant pandas in the capital of Sichuan.',
    coords: [30.66, 104.0633],
    label: { desktop: [219, 358], mobile: [63, 130] },
    guideSlugs: ['chengdu-travel-guide', 'leshan-buddha-travel-guide'],
  },
  {
    id: 'chongqing',
    name: 'Chongqing',
    blurb: 'A mountain city of two rivers, hot pot and a train that runs through a building.',
    coords: [29.5637, 106.5504],
    label: { desktop: [323, 338], mobile: [179, 161] },
    guideSlugs: ['chongqing-travel-guide'],
  },
  {
    id: 'zhangjiajie',
    name: 'Zhangjiajie',
    blurb: 'Sandstone pillars at Wulingyuan, and Tianmen Mountain.',
    coords: [29.117, 110.479],
    label: { desktop: [320, 396], mobile: [218, 208] },
    guideSlugs: ['zhangjiajie-travel-guide', 'tianmen-mountain-travel-guide'],
  },
  {
    id: 'guilin',
    name: 'Guilin',
    blurb: 'Limestone peaks rising straight from the Li River.',
    coords: [25.275, 110.296],
    label: { desktop: [377, 442], mobile: [168, 255] },
    guideSlugs: ['guilin-travel-guide', 'yangshuo-travel-guide', 'li-river-travel-guide'],
  },
  {
    id: 'guangzhou',
    name: 'Guangzhou',
    blurb: 'Cantonese food, Shamian Island and the Canton Tower.',
    coords: [23.13, 113.26],
    label: { desktop: [492, 535], mobile: [265, 256] },
    guideSlugs: [],
    stays: [
      { name: 'Guangzhou, 3 days', href: '/tours/china/stopover/guangzhou' },
      { name: 'Guangzhou & Shenzhen, 4 days', href: '/tours/china/stopover/guangzhou-shenzhen' },
    ],
    // "Canton Tower at night 01" by Shujianyang, Wikimedia Commons, CC0.
    image: '/images/guides/map/guangzhou-canton-tower-night.webp',
  },
  {
    id: 'kunming',
    name: 'Kunming',
    blurb: 'Capital of Yunnan, known for its mild climate all year.',
    coords: [25.0464, 102.7094],
    label: { desktop: [206, 494], mobile: [95, 292] },
    guideSlugs: ['kunming-travel-guide', 'yunnan-travel-guide'],
  },
  {
    id: 'dali',
    name: 'Dali',
    blurb: 'Once the capital of the Nanzhao Kingdom.',
    coords: [25.7026, 100.1554],
    label: { desktop: [129, 478], mobile: [63, 247] },
    guideSlugs: ['dali-travel-guide', 'yunnan-travel-guide'],
  },
  {
    id: 'lijiang',
    name: 'Lijiang',
    blurb: 'Naxi heritage at about 2,400 metres above sea level.',
    coords: [26.8667, 100.2333],
    label: { desktop: [180, 402], mobile: [135, 207] },
    guideSlugs: ['lijiang-travel-guide', 'yunnan-travel-guide'],
  },
  {
    id: 'shangri-la',
    name: 'Shangri-La',
    blurb: 'Tibetan culture and highland scenery in Yunnan.',
    coords: [27.825, 99.7025],
    label: { desktop: [82, 430], mobile: [52, 180] },
    guideSlugs: ['shangri-la-travel-guide', 'yunnan-travel-guide'],
  },
];

/** Every guide belongs to exactly one group; a test fails when a new guide is left out. */
export const GUIDE_REGIONS: { id: string; title: string; guideSlugs: string[] }[] = [
  {
    id: 'beijing',
    title: 'Beijing & the Great Wall',
    guideSlugs: ['beijing-travel-guide', 'great-wall-travel-guide', 'forbidden-city-travel-guide', 'temple-of-heaven-travel-guide'],
  },
  {
    id: 'xian',
    title: 'Xi’an',
    guideSlugs: ['xian-travel-guide', 'terracotta-warriors-travel-guide', 'xian-city-wall-travel-guide', 'big-wild-goose-pagoda-travel-guide'],
  },
  {
    id: 'shanghai',
    title: 'Shanghai, Suzhou & Hangzhou',
    guideSlugs: [
      'shanghai-travel-guide',
      'the-bund-travel-guide',
      'yu-garden-travel-guide',
      'suzhou-travel-guide',
      'hangzhou-travel-guide',
      'west-lake-travel-guide',
    ],
  },
  {
    id: 'chengdu-chongqing',
    title: 'Chengdu & Chongqing',
    guideSlugs: ['chengdu-travel-guide', 'leshan-buddha-travel-guide', 'chongqing-travel-guide'],
  },
  {
    id: 'zhangjiajie',
    title: 'Zhangjiajie',
    guideSlugs: ['zhangjiajie-travel-guide', 'tianmen-mountain-travel-guide'],
  },
  {
    id: 'guilin',
    title: 'Guilin & the Li River',
    guideSlugs: ['guilin-travel-guide', 'yangshuo-travel-guide', 'li-river-travel-guide'],
  },
  {
    id: 'yunnan',
    title: 'Yunnan',
    guideSlugs: [
      'yunnan-travel-guide',
      'kunming-travel-guide',
      'dali-travel-guide',
      'lijiang-travel-guide',
      'shangri-la-travel-guide',
    ],
  },
  {
    id: 'routes',
    title: 'Multi-city routes',
    guideSlugs: ['beijing-xian-discovery-guide', 'shanghai-surroundings-discovery-guide', 'chongqing-chengdu-discovery-guide'],
  },
];

/** Card lines for guides whose hero subtitle is too long for a small card. */
export const GUIDE_CARD_LINES: Record<string, string> = {
  'forbidden-city-travel-guide': 'Imperial palaces at the heart of Beijing',
  'terracotta-warriors-travel-guide': 'Life-sized soldiers, a day trip from Xi’an',
  'great-wall-travel-guide': 'Badaling, Mutianyu and Simatai compared',
  'chongqing-travel-guide': 'Hongyadong, Liziba monorail and hot pot',
  'zhangjiajie-travel-guide': 'Wulingyuan, Tianmen Mountain and the glass bridge',
};
