import { Metadata } from 'next';
import Image from 'next/image';
import { buildCtsPageMetadata } from '@/lib/seo-metadata';
import HubHero from '@/components/seo/HubHero';
import TourGrid from '@/components/seo/TourGrid';
import SectionTitle from '@/components/SectionTitle';
import CTASection from '@/components/CTASection';
import TrustBar from '@/components/TrustBar';
import { getPublishedChinaTours } from '@/lib/data/published-tour-catalog';
import type { Tour } from '@/lib/data/tours';

/**
 * Ad landing page for the YouTube campaign. It shows five tours straight from the
 * published catalog, so prices and dates always match the tour pages. It makes no
 * airline claims: those wait for written confirmation from the airline.
 */
const CAMPAIGN_TOUR_SLUGS = [
  'landscapes',
  'imperial-heritage',
  'grand-tour',
  'silk-road',
  'shanghai-surroundings',
] as const;

const TITLE = 'Small-Group China Tours from Auckland';
const DESCRIPTION =
  'Expert-led small-group China tours from New Zealand. See current prices and departure dates for five CTS Tours itineraries.';

function selectCampaignTours(tours: Tour[]): Tour[] {
  const found: Tour[] = [];
  for (const slug of CAMPAIGN_TOUR_SLUGS) {
    const tour = tours.find((t) => t.slug === slug);
    if (tour && !tour.soldOut) found.push(tour);
  }
  return found;
}

export async function generateMetadata(): Promise<Metadata> {
  return buildCtsPageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: '/china-eastern',
    ogImagePath: 'https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/great-wall-mist.jpg',
    ogImageAlt: 'Small-group China tours from Auckland with CTS Tours',
    ogType: 'website',
    robots: { index: false, follow: true },
  });
}

export const revalidate = 15;

export default async function ChinaEasternLandingPage() {
  const campaignTours = selectCampaignTours(await getPublishedChinaTours());

  return (
    <>
      <HubHero
        title={TITLE}
        subtitle="Expert-led small groups. Prices and departure dates below are the same as on each tour page."
        backgroundImage="https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/great-wall-mist.jpg"
      />

      <section className="bg-white border-b border-warm-100">
        <div className="container mx-auto px-4 py-6 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
          <Image
            src="/images/brand/cts-logo-640.webp"
            alt="CTS Tours"
            width={160}
            height={48}
            className="h-12 w-auto"
            unoptimized
          />
          <span className="text-2xl font-serif text-gray-400" aria-hidden="true">×</span>
          <Image
            src="/images/brand/china-eastern-logo.png"
            alt="China Eastern Airlines"
            width={296}
            height={61}
            className="h-12 w-auto"
            unoptimized
          />
        </div>
      </section>

      <TrustBar />

      <div className="bg-white">
        <div className="container mx-auto px-4 py-16">
          <SectionTitle
            title="Choose your China journey"
            subtitle="Pick a tour to see the full itinerary, dates and price."
          />
          <TourGrid tours={campaignTours} columns={2} />
        </div>
      </div>

      <CTASection
        title="Not sure which tour suits you?"
        description="Talk to our Auckland team. We will help you compare dates and itineraries."
        primaryButtonText="Contact Us"
        primaryButtonLink="/contact"
        secondaryButtonText="Browse All Tours"
        secondaryButtonLink="/china-tours"
      />
    </>
  );
}
