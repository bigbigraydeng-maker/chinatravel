import { Metadata } from 'next';
import CityTourHub from '@/components/seo/CityTourHub';
import type { GuideLinkCard } from '@/components/seo/GuideLinksSection';
import SchemaMarkup from '@/components/SchemaMarkup';
import { getPublishedTours, getPublishedToursByCityName } from '@/lib/data/published-tour-catalog';
import { generateTouristDestinationSchema, generateBreadcrumbListSchema } from '@/lib/schema-seo';
import { beijingToursMeta as baseMeta } from '@/lib/data/seo-pages';
import { cityHubMetaForTours } from '@/lib/data/destination-hub-meta';
import { getSiteUrl } from '@/lib/site';
import { buildCtsPageMetadata } from '@/lib/seo-metadata';

export const revalidate = 15;

export async function generateMetadata(): Promise<Metadata> {
  const meta = cityHubMetaForTours(baseMeta, await getPublishedTours());
  return buildCtsPageMetadata({
    title: meta.title,
    description: meta.description,
    path: '/beijing-tours',
    ogImagePath: 'https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/forbidden-city-aerial.jpg',
    ogImageAlt: 'Beijing Tours from New Zealand — Great Wall, Forbidden City, CTS Tours',
    keywords: ['Beijing tours New Zealand', 'Great Wall tours', 'Forbidden City', 'Beijing travel', 'CTS Tours'],
    ogType: 'website',
  });
}

export default async function BeijingToursPage() {
  const tours = await getPublishedToursByCityName('beijing');
  const meta = cityHubMetaForTours(baseMeta, await getPublishedTours());
  const taleTour = tours.find((tour) => tour.slug === 'beijing-xian' && !tour.soldOut);
  const guideLinks: GuideLinkCard[] = [
    { label: 'Great Wall Travel Guide', href: '/great-wall-travel-guide', icon: 'landmark', description: 'History, hikes & access tips' },
    { label: 'Forbidden City Travel Guide', href: '/forbidden-city-travel-guide', icon: 'landmark', description: 'Imperial palace inside out' },
    { label: 'Beijing Travel Guide', href: '/beijing-travel-guide', icon: 'building', description: 'Full city visitor guide' },
    { label: 'Great Wall Trekking Guide', href: '/blog/great-wall-trekking-guide', icon: 'footprints', description: 'Which section, how steep, best time' },
    { label: 'Forbidden City Insider Tips', href: '/blog/forbidden-city-insider-tips', icon: 'map', description: 'The route most visitors miss' },
    { label: 'Beijing Hutong Culture', href: '/blog/beijing-hutong-culture', icon: 'building', description: "Old Peking's hidden laneways" },
    { label: 'Terracotta Warriors Guide', href: '/terracotta-warriors-travel-guide', icon: 'landmark', description: "Xi'an day trip from Beijing by high-speed train" },
    ...(taleTour ? [{
      label: `${taleTour.name} — published tour`,
      href: `/tours/${taleTour.destination}/${taleTour.tier}/${taleTour.slug}`,
      icon: 'leaf' as const,
      description: `${taleTour.duration} · ${taleTour.price}`,
    }] : []),
  ];

  const schemas = [
    generateTouristDestinationSchema(
      'Beijing',
      meta.description,
      '/beijing-tours',
      tours
    ),
    generateBreadcrumbListSchema([
      { name: 'Home', url: '/' },
      { name: 'Tours', url: '/tours' },
      { name: 'China Tours', url: '/china-tours' },
      { name: 'Beijing', url: '/beijing-tours' }
    ])
  ];

  return (
    <>
      <SchemaMarkup data={schemas} />
      <CityTourHub
        cityName={meta.cityName}
        heroTitle={meta.h1}
        heroSubtitle={meta.heroSubtitle}
        heroImage="https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/forbidden-city-aerial.jpg"
        introText={meta.introText}
        highlights={meta.highlights}
        bestTimeToVisit={meta.bestTimeToVisit}
        tours={tours}
        faqs={meta.faqs}
        guideLinks={guideLinks}
      />
    </>
  );
}
