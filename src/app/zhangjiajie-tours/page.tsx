import { Metadata } from 'next';
import { buildCtsPageMetadata } from '@/lib/seo-metadata';
import CityTourHub from '@/components/seo/CityTourHub';
import SchemaMarkup from '@/components/SchemaMarkup';
import { getPublishedTours, getPublishedToursByCityName } from '@/lib/data/published-tour-catalog';
import { generateTouristDestinationSchema, generateBreadcrumbListSchema } from '@/lib/schema-seo';
import { zhangjiajieToursMetadata as baseMeta } from '@/lib/data/seo-pages';
import { cityHubMetaForTours } from '@/lib/data/destination-hub-meta';

export async function generateMetadata(): Promise<Metadata> {
  const meta = cityHubMetaForTours(baseMeta, await getPublishedTours());
  return buildCtsPageMetadata({
    title: meta.title,
    description: meta.description,
    path: '/zhangjiajie-tours',
    ogImagePath: 'https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/zhangjiajie.jpg',
    ogImageAlt: 'Zhangjiajie Tours - Avatar Mountains, Glass Bridge, CTS Tours',
    keywords: ['Zhangjiajie tours New Zealand', 'Avatar mountains', 'Zhangjiajie glass bridge', 'CTS Tours'],
    ogType: 'website',
  });
}

export default async function ZhangjiajieToursPage() {
  const tours = await getPublishedToursByCityName('zhangjiajie');
  const meta = cityHubMetaForTours(baseMeta, await getPublishedTours());

  const schemas = [
    generateTouristDestinationSchema('Zhangjiajie', meta.description, '/zhangjiajie-tours', tours),
    generateBreadcrumbListSchema([
      { name: 'Home', url: '/' },
      { name: 'Tours', url: '/tours' },
      { name: 'China Tours', url: '/china-tours' },
      { name: 'Zhangjiajie', url: '/zhangjiajie-tours' }
    ])
  ];

  return (
    <>
      <SchemaMarkup data={schemas} />
      <CityTourHub
        cityName={meta.cityName}
        heroTitle={meta.h1}
        heroSubtitle={meta.heroSubtitle}
        heroImage="https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/zhangjiajie.jpg"
        introText={meta.introText}
        highlights={meta.highlights}
        bestTimeToVisit={meta.bestTimeToVisit}
        tours={tours}
        faqs={meta.faqs}
        guideLinks={[
          { label: 'Zhangjiajie Travel Guide', href: '/zhangjiajie-travel-guide', icon: 'mountain', description: 'Avatar peaks explorer guide' },
          { label: 'Tianmen Mountain Guide', href: '/tianmen-mountain-travel-guide', icon: 'building', description: 'Glass walkway & cable car tips' },
        ]}
      />
    </>
  );
}
