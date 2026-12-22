import { Metadata } from 'next';
import { buildCtsPageMetadata } from '@/lib/seo-metadata';
import SchemaMarkup from '@/components/SchemaMarkup';
import FAQPageTemplate from '@/components/seo/FAQPageTemplate';
import {
  faqPlanningYourChinaTrip,
  faqBeijingTravel,
  faqGreatWall,
  faqTourPlanning,
  faqVisaRequirements,
  faqBestTimeTravel
} from '@/lib/data/faq-pages';
import { generateArticleSchema, generateBreadcrumbListSchema, generateFAQPageSchema } from '@/lib/schema-seo';

// Map slug to FAQ page data
const faqPages: Record<string, typeof faqPlanningYourChinaTrip> = {
  'faq-planning-your-china-trip': faqPlanningYourChinaTrip,
  'faq-beijing-travel': faqBeijingTravel,
  'faq-great-wall-of-china': faqGreatWall,
  'tour-planning': faqTourPlanning,
  'visa-requirements': faqVisaRequirements,
  'best-time-travel': faqBestTimeTravel
};

// Generate static params for all FAQ pages
export async function generateStaticParams() {
  return Object.keys(faqPages).map(slug => ({ slug }));
}

// Generate metadata dynamically
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const page = faqPages[params.slug];
  if (!page) return {};

  return buildCtsPageMetadata({
    title: page.title,
    description: page.metaDescription,
    path: `/faq/${page.slug}`,
    ogImagePath: 'https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/great-wall-green.jpg',
    ogImageAlt: page.title,
    keywords: [page.title, 'China FAQ', 'China travel questions'],
    ogType: 'article',
  });
}

export default function FAQPage({ params }: { params: { slug: string } }) {
  const page = faqPages[params.slug];

  if (!page) {
    return <div className="container mx-auto px-4 py-16 text-center">FAQ page not found</div>;
  }

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'FAQ', url: '/faq' },
    { name: page.title.split(':')[0], url: `/faq/${page.slug}` }
  ];

  // The template is a client component, so every prop ships in the page source.
  // Keep our keyword research (searchIntent, monthlySearches) out of it.
  const publicFaqs = page.faqs.map(({ question, answer }) => ({ question, answer }));

  // Generate schemas
  const schemas = [
    generateArticleSchema(page.title, page.metaDescription, `/faq/${page.slug}`),
    generateBreadcrumbListSchema(breadcrumbs),
    generateFAQPageSchema(
      `/faq/${page.slug}`,
      publicFaqs
    )
  ];

  return (
    <>
      <SchemaMarkup data={schemas} />
      <FAQPageTemplate page={{ ...page, faqs: publicFaqs }} breadcrumbs={breadcrumbs} />
    </>
  );
}
