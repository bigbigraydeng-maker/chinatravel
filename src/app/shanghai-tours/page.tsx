import { Metadata } from 'next';
import { buildCtsPageMetadata } from '@/lib/seo-metadata';
import CityTourHub from '@/components/seo/CityTourHub';
import SchemaMarkup from '@/components/SchemaMarkup';
import { getPublishedTours, getPublishedToursByCityName } from '@/lib/data/published-tour-catalog';
import { generateTouristDestinationSchema, generateBreadcrumbListSchema } from '@/lib/schema-seo';
import { shanghaiToursMeta as baseMeta } from '@/lib/data/seo-pages';
import { cityHubMetaForTours } from '@/lib/data/destination-hub-meta';

export async function generateMetadata(): Promise<Metadata> {
  const meta = cityHubMetaForTours(baseMeta, await getPublishedTours());
  return buildCtsPageMetadata({
    title: meta.title,
    description: meta.description,
    path: '/shanghai-tours',
    ogImagePath: 'https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/shanghai-skyline.jpg',
    ogImageAlt: 'Shanghai Tours from New Zealand - The Bund, Skyline, CTS Tours',
    keywords: ['Shanghai tours New Zealand', 'The Bund', 'Shanghai travel', 'CTS Tours'],
    ogType: 'website',
  });
}

export default async function ShanghaiToursPage() {
  const tours = await getPublishedToursByCityName('shanghai');
  const meta = cityHubMetaForTours(baseMeta, await getPublishedTours());

  const schemas = [
    generateTouristDestinationSchema('Shanghai', meta.description, '/shanghai-tours', tours),
    generateBreadcrumbListSchema([
      { name: 'Home', url: '/' },
      { name: 'Tours', url: '/tours' },
      { name: 'China Tours', url: '/china-tours' },
      { name: 'Shanghai', url: '/shanghai-tours' }
    ])
  ];

  return (
    <>
      <SchemaMarkup data={schemas} />
      <CityTourHub
        cityName={meta.cityName}
        heroTitle={meta.h1}
        heroSubtitle={meta.heroSubtitle}
        heroImage="https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/shanghai-skyline.jpg"
        introText={meta.introText}
        highlights={meta.highlights}
        bestTimeToVisit={meta.bestTimeToVisit}
        tours={tours}
        faqs={meta.faqs}
        guideLinks={[
          { label: 'Shanghai Travel Guide', href: '/shanghai-travel-guide', icon: 'building', description: 'Bund, French Concession & more' },
          { label: 'Hangzhou Travel Guide', href: '/hangzhou-travel-guide', icon: 'coffee', description: 'West Lake day trip from Shanghai' },
          { label: 'Suzhou Travel Guide', href: '/suzhou-travel-guide', icon: 'leaf', description: 'Classical gardens & canal towns' },
          { label: 'Shanghai Skyline & Modern China', href: '/blog/shanghai-skyline-modern-china', icon: 'building', description: 'Bund, Pudong & French Concession explained' },
          { label: 'Suzhou Classical Gardens', href: '/blog/suzhou-gardens-guide-nz', icon: 'flower', description: 'UNESCO gardens — which to visit & when' },
          { label: 'Zhujiajiao Water Village', href: '/blog/zhujiajiao-water-village', icon: 'ship', description: 'Day trip guide to Shanghai\'s ancient town' },
        ]}
      />
    </>
  );
}
