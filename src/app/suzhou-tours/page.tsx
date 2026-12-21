import { Metadata } from 'next';
import { buildCtsPageMetadata } from '@/lib/seo-metadata';
import CityTourHub from '@/components/seo/CityTourHub';
import SchemaMarkup from '@/components/SchemaMarkup';
import { getPublishedToursByCityName } from '@/lib/data/published-tour-catalog';
import { generateTouristDestinationSchema, generateBreadcrumbListSchema } from '@/lib/schema-seo';
import { suzhouToursMeta } from '@/lib/data/seo-pages';
import type { HubProseSection } from '@/lib/data/destination-hubs';

const suzhouNzProse: HubProseSection[] = [
  {
    heading: 'Suzhou tours from Auckland & Christchurch',
    paragraphs: [
      [
        'CTS bundles return international flights from Auckland on published Jiangnan departures; Christchurch connections can be added when you ',
        { text: 'contact our Auckland team', href: '/contact' },
        '. You land in Shanghai, then we handle high-speed rail or coach to Suzhou gardens — typically 25–35 minutes from Hongqiao. Read the ',
        { text: 'Suzhou travel guide for NZ visitors', href: '/suzhou-travel-guide' },
        ' for garden pacing before you choose dates.',
      ],
      [
        'Shanghai + Suzhou + Hangzhou fits comfortably inside the 30-day visa-free stay for ordinary New Zealand passports. Confirm border documents on the ',
        { text: 'China visa guide for New Zealanders', href: '/china-visa-guide-for-new-zealanders' },
        ', then open ',
        { text: 'China tours from Auckland', href: '/china-tours-from-auckland' },
        ' to compare upcoming departures that include garden time.',
      ],
    ],
  },
  {
    heading: 'Guided Suzhou & Jiangnan packages',
    paragraphs: [
      [
        'Our flagship Jiangnan route is ',
        { text: 'Shanghai & Beyond', href: '/tours/china/discovery/shanghai-surroundings' },
        ' — two nights in Suzhou for UNESCO gardens and Pingjiang Road canals after Shanghai city time. Prefer a shorter taster? The Shanghai + Suzhou stopover packs both cities into a compact break.',
      ],
    ],
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return buildCtsPageMetadata({
    title: suzhouToursMeta.title,
    description: suzhouToursMeta.description,
    path: '/suzhou-tours',
    ogImagePath: 'https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/suzhou-canal.jpg',
    ogImageAlt: 'Suzhou Tours - Classical Gardens, Canal Towns, CTS Tours',
    keywords: ['Suzhou tours New Zealand', 'Suzhou classical gardens', 'Suzhou canal tours', 'CTS Tours'],
    ogType: 'website',
  });
}

export default async function SuzhouToursPage() {
  const tours = await getPublishedToursByCityName('suzhou');

  const schemas = [
    generateTouristDestinationSchema('Suzhou', suzhouToursMeta.description, '/suzhou-tours', tours),
    generateBreadcrumbListSchema([
      { name: 'Home', url: '/' },
      { name: 'Tours', url: '/tours' },
      { name: 'China Tours', url: '/china-tours' },
      { name: 'Suzhou', url: '/suzhou-tours' }
    ])
  ];

  return (
    <>
      <SchemaMarkup data={schemas} />
      <CityTourHub
        cityName={suzhouToursMeta.cityName}
        heroTitle={suzhouToursMeta.h1}
        heroSubtitle={suzhouToursMeta.heroSubtitle}
        heroImage="https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/suzhou-canal.jpg"
        introText={suzhouToursMeta.introText}
        highlights={suzhouToursMeta.highlights}
        bestTimeToVisit={suzhouToursMeta.bestTimeToVisit}
        tours={tours}
        faqs={suzhouToursMeta.faqs}
        proseSections={suzhouNzProse}
        guideLinks={[
          { label: 'China visa guide (NZ)', href: '/china-visa-guide-for-new-zealanders', icon: 'passport', description: '30-day entry documents before you book' },
          { label: 'Tours from Auckland', href: '/china-tours-from-auckland', icon: 'plane', description: 'Direct departures & Christchurch feeders' },
          { label: 'Suzhou Travel Guide', href: '/suzhou-travel-guide', icon: 'leaf', description: 'UNESCO gardens & canal visitor tips' },
          { label: 'Suzhou Classical Gardens', href: '/blog/suzhou-gardens-guide-nz', icon: 'flower', description: 'Planning your Suzhou garden visits' },
          { label: 'Hangzhou Travel Guide', href: '/hangzhou-travel-guide', icon: 'coffee', description: 'West Lake & Longjing tea guide' },
        ]}
      />
    </>
  );
}
