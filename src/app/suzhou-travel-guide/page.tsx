import { Metadata } from 'next';
import DestinationGuide from '@/components/seo/DestinationGuide';
import SchemaMarkup from '@/components/SchemaMarkup';
import { getGuideBySlug } from '@/lib/data/guides';
import { getSiteUrl } from '@/lib/site';
import { buildCtsPageMetadata } from '@/lib/seo-metadata';

const SLUG = 'suzhou-travel-guide';
export async function generateMetadata(): Promise<Metadata> {
  const guide = getGuideBySlug(SLUG);
  if (!guide) return { title: 'Travel Guide | CTS Tours' };

  return buildCtsPageMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/${SLUG}`,
    ogImagePath: guide.heroImage,
    ogImageAlt: guide.h1,
    keywords: guide.keywords,
    ogType: 'article',
    openGraphTitle: guide.metaTitle,
    openGraphDescription: guide.metaDescription,
  });
}

export default function GuidePage() {
  const siteUrl = getSiteUrl();
  const guide = getGuideBySlug(SLUG);
  if (!guide) return <div className="text-center py-20 text-gray-500">Guide not found</div>;

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.h1,
      description: guide.metaDescription,
      image: `${guide.heroImage.startsWith('http') ? guide.heroImage : `${siteUrl}${guide.heroImage}`}`,
      datePublished: guide.createdAt,
      dateModified: guide.updatedAt,
      author: { '@type': 'Organization', name: 'CTS Tours', url: siteUrl },
      publisher: {
        '@type': 'Organization',
        name: 'CTS Tours',
        url: siteUrl,
        logo: { '@type': 'ImageObject', url: `${siteUrl}/images/cts-logo.png` },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteUrl}/${SLUG}` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Travel Guides', item: `${siteUrl}/china-tours` },
        { '@type': 'ListItem', position: 3, name: guide.destinationName, item: `${siteUrl}/${SLUG}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  return (
    <>
      <SchemaMarkup data={schema} />
      <DestinationGuide guide={guide} />
      <section className="bg-emerald-50 border-t border-emerald-200 py-10">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="font-serif text-2xl font-semibold text-emerald-900 mb-3">
            Shanghai, Suzhou & Jiangnan from New Zealand
          </h2>
          <p className="text-gray-700 mb-6">
            Auckland departures land in Shanghai; we add Suzhou garden nights on Shanghai & Beyond–style routes. Confirm 30-day visa-free documents on our{' '}
            <a href="/china-visa-guide-for-new-zealanders" className="text-emerald-800 font-medium underline underline-offset-2 hover:text-emerald-950">
              China visa guide for New Zealanders
            </a>{' '}
            before you hold seats.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/suzhou-tours"
              className="inline-block bg-emerald-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-emerald-700 transition"
            >
              Suzhou tours from NZ →
            </a>
            <a
              href="/tours/china/discovery/shanghai-surroundings"
              className="inline-block bg-white text-emerald-800 font-semibold px-6 py-3 rounded-lg border border-emerald-300 hover:bg-emerald-50 transition"
            >
              Shanghai & Beyond departures →
            </a>
          </div>
        </div>
      </section>
      <section className="bg-warm-50 border-t border-warm-200 py-10">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="font-serif text-2xl font-semibold text-accent mb-3">
            Talk to an Auckland specialist
          </h2>
          <p className="text-gray-600 mb-6">
            Need Christchurch feeders, garden pacing advice, or a written itinerary for immigration? Our TAANZ-bonded team quotes in NZD with no obligation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/contact"
              className="inline-block bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition"
            >
              Request a Jiangnan quote →
            </a>
            <a
              href="/china-tours-from-auckland"
              className="inline-block bg-white text-accent font-semibold px-6 py-3 rounded-lg border border-warm-200 hover:border-primary/40 transition"
            >
              China tours from Auckland →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
