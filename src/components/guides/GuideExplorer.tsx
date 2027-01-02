'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { GUIDE_CARD_LINES, GUIDE_REGIONS } from '@/lib/data/guide-map';
import { Icon, type IconName } from '@/components/ui/Icon';
import GuideMap from './GuideMap';
import { trackGuideHub, type GuideSummary } from './guide-hub';

type Category = 'all' | 'cities' | 'yunnan' | 'landmarks' | 'regions' | 'discovery';

const CATEGORIES: { id: Category; label: string; icon?: IconName }[] = [
  { id: 'all',       label: 'All Guides' },
  { id: 'cities',    label: 'Major Cities',   icon: 'building' },
  { id: 'yunnan',    label: 'Yunnan',         icon: 'sunrise' },
  { id: 'landmarks', label: 'Landmarks',      icon: 'landmark' },
  { id: 'regions',   label: 'Scenic Regions', icon: 'ship' },
  { id: 'discovery', label: 'Discovery Tours',icon: 'plane' },
];

const SLUG_CATEGORY: Record<string, Category> = {
  'beijing-travel-guide':                    'cities',
  'xian-travel-guide':                       'cities',
  'shanghai-travel-guide':                   'cities',
  'chengdu-travel-guide':                    'cities',
  'guilin-travel-guide':                     'cities',
  'zhangjiajie-travel-guide':               'cities',
  'yunnan-travel-guide':                     'yunnan',
  'lijiang-travel-guide':                    'yunnan',
  'dali-travel-guide':                       'yunnan',
  'kunming-travel-guide':                    'yunnan',
  'shangri-la-travel-guide':                 'yunnan',
  'great-wall-travel-guide':                 'landmarks',
  'forbidden-city-travel-guide':             'landmarks',
  'terracotta-warriors-travel-guide':        'landmarks',
  'leshan-buddha-travel-guide':              'landmarks',
  'tianmen-mountain-travel-guide':           'landmarks',
  'temple-of-heaven-travel-guide':           'landmarks',
  'xian-city-wall-travel-guide':             'landmarks',
  'big-wild-goose-pagoda-travel-guide':      'landmarks',
  'west-lake-travel-guide':                  'landmarks',
  'yu-garden-travel-guide':                  'landmarks',
  'the-bund-travel-guide':                   'landmarks',
  'yangshuo-travel-guide':                   'regions',
  'li-river-travel-guide':                   'regions',
  'hangzhou-travel-guide':                   'regions',
  'suzhou-travel-guide':                     'regions',
  'chongqing-travel-guide':                  'regions',
  'beijing-xian-discovery-guide':            'discovery',
  'chongqing-chengdu-discovery-guide':       'discovery',
  'shanghai-surroundings-discovery-guide':   'discovery',
};

function trackGuideOpen(guide: GuideSummary, placement: 'library' | 'map', category: Category, searchTerm: string) {
  trackGuideHub('guide_hub_guide_open', {
    guide_slug: guide.slug,
    guide_name: guide.destinationName,
    guide_category: SLUG_CATEGORY[guide.slug] ?? 'other',
    selected_filter: category,
    search_term: searchTerm.trim().toLowerCase(),
    placement,
  });
}

/** Lets "xian" and both apostrophes find Xi'an. */
const searchable = (text: string) => text.toLowerCase().replace(/['’]/g, '');

const cardLine = (guide: GuideSummary) => GUIDE_CARD_LINES[guide.slug] ?? guide.heroSubtitle;

function GuideCard({
  guide,
  category,
  searchTerm,
}: {
  guide: GuideSummary;
  category: Category;
  searchTerm: string;
}) {
  return (
    <Link
      href={`/${guide.slug}`}
      onClick={() => trackGuideOpen(guide, 'library', category, searchTerm)}
      className="group flex items-center gap-3.5 rounded-xl border border-warm-200 bg-white p-2.5 transition-colors hover:border-primary"
    >
      <span className="relative h-[66px] w-[92px] shrink-0 overflow-hidden rounded-lg bg-warm-100">
        <Image
          src={guide.heroImage}
          alt=""
          fill
          sizes="92px"
          className={`object-cover ${guide.heroImageClassName ?? ''}`}
          loading="lazy"
        />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold leading-snug text-accent group-hover:text-primary">
          {guide.destinationName}
        </span>
        <span className="mt-0.5 line-clamp-2 text-sm leading-snug text-gray-600">{cardLine(guide)}</span>
      </span>
    </Link>
  );
}

const CARD_GRID = 'grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 xl:grid-cols-4';

interface Props {
  guides: GuideSummary[];
}

export default function GuideExplorer({ guides }: Props) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  // Phones start with one region open to keep the page short; wider screens always show every region.
  const [openRegions, setOpenRegions] = useState<string[]>([GUIDE_REGIONS[0].id]);

  const isDefault = search === '' && activeCategory === 'all';

  const filtered = useMemo(() => {
    return guides.filter(g => {
      const matchesCategory = activeCategory === 'all' || SLUG_CATEGORY[g.slug] === activeCategory;
      const q = searchable(search.trim());
      const matchesSearch =
        q === '' ||
        [g.destinationName, g.heroSubtitle, cardLine(g)].some(text => searchable(text).includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [guides, search, activeCategory]);

  const toggleRegion = (id: string) =>
    setOpenRegions(open => (open.includes(id) ? open.filter(r => r !== id) : [...open, id]));

  return (
    <div>
      <GuideMap guides={guides} onGuideOpen={guide => trackGuideOpen(guide, 'map', activeCategory, search)} />

      {/* ── Sticky search + filter bar ────────────────────────── */}
      <div className="sticky top-16 z-20 bg-white/95 backdrop-blur-md border-b border-warm-100 py-3">
        <div className="container">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            {/* Search input */}
            <div className="relative w-full sm:w-60 flex-shrink-0">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search destinations…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 bg-warm-50"
              />
            </div>

            {/* Category tabs — horizontally scrollable on mobile */}
            <div className="flex w-full gap-2 overflow-x-auto pb-0.5 sm:flex-1 min-w-0">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    trackGuideHub('guide_hub_filter_select', {
                      filter_name: cat.id,
                    });
                  }}
                  aria-pressed={activeCategory === cat.id}
                  className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 ${
                    activeCategory === cat.id
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-warm-50 text-gray-600 hover:bg-warm-100'
                  }`}
                >
                  {cat.icon && (
                    <Icon
                      name={cat.icon}
                      className={`inline-block w-4 h-4 mr-1.5 -mt-0.5 ${
                        activeCategory === cat.id ? 'text-white' : 'text-primary'
                      }`}
                    />
                  )}
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Content ───────────────────────────────────────────── */}
      <div className="container py-12 pb-24">
        {/* Results count when filtering */}
        {!isDefault && (
          <p className="text-sm text-gray-500 mb-6">
            {filtered.length} guide{filtered.length !== 1 ? 's' : ''} found
            {search && (
              <>
                {' '}for &ldquo;<span className="font-medium text-accent">{search}</span>&rdquo;
              </>
            )}
          </p>
        )}

        {isDefault ? (
          <>
            <h2 className="mb-4 font-serif text-2xl text-accent md:text-3xl">All {guides.length} guides by region</h2>
            {GUIDE_REGIONS.map(region => {
              const open = openRegions.includes(region.id);
              const regionGuides = region.guideSlugs.flatMap(slug => guides.find(g => g.slug === slug) ?? []);
              const count = `${regionGuides.length} guides`;
              return (
                <section key={region.id} className="border-t border-warm-200 py-1.5 md:py-6">
                  <h3 className="font-serif text-xl text-accent">
                    <button
                      type="button"
                      onClick={() => toggleRegion(region.id)}
                      aria-expanded={open}
                      aria-controls={`guides-${region.id}`}
                      className="flex min-h-[52px] w-full items-center justify-between gap-3 text-left md:hidden"
                    >
                      {region.title}
                      <span className="shrink-0 font-sans text-sm text-gray-600">
                        {count} <span aria-hidden="true" className="ml-1 text-lg text-primary">{open ? '−' : '+'}</span>
                      </span>
                    </button>
                    <span className="hidden items-baseline gap-3 md:flex">
                      {region.title}
                      <span className="font-sans text-sm text-gray-600">{count}</span>
                    </span>
                  </h3>
                  <div
                    id={`guides-${region.id}`}
                    className={`${open ? 'grid' : 'hidden md:grid'} ${CARD_GRID} pb-4 pt-1 md:pb-0 md:pt-4`}
                  >
                    {regionGuides.map(g => (
                      <GuideCard key={g.id} guide={g} category={activeCategory} searchTerm={search} />
                    ))}
                  </div>
                </section>
              );
            })}
          </>
        ) : filtered.length > 0 ? (
          <div className={`grid ${CARD_GRID}`}>
            {filtered.map(g => (
              <GuideCard key={g.id} guide={g} category={activeCategory} searchTerm={search} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <Icon name="search" className="w-10 h-10 text-warm-300 mx-auto mb-4" />
            <p className="text-lg font-semibold text-accent mb-2">No guides found</p>
            <p className="text-gray-500 text-sm mb-4">
              Try a different search term, choose a city on the map above or browse all categories.
            </p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('all'); }}
              className="text-primary text-sm underline underline-offset-2"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* CTA */}
        <div className="mt-20 p-8 md:p-12 bg-gradient-to-r from-warm-50 to-warm-100 rounded-2xl text-center">
          <h3 className="text-2xl font-bold font-serif text-accent mb-3">Ready to Plan Your Journey?</h3>
          <p className="text-gray-600 max-w-xl mx-auto mb-6 text-sm md:text-base">
            Our China specialists are ready to craft your perfect itinerary — tailored to your dates, interests, and pace.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/china-tours"
              className="bg-primary text-white px-8 py-3 rounded-full hover:shadow-lg transition-shadow font-medium text-sm"
            >
              View China Tours
            </Link>
            <Link
              href="/contact"
              className="border-2 border-primary text-primary px-8 py-3 rounded-full hover:bg-primary hover:text-white transition-colors font-medium text-sm"
            >
              Talk to a Specialist
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
