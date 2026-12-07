import { Metadata } from 'next';
import Image from 'next/image';
import { buildCtsPageMetadata } from '@/lib/seo-metadata';
import TourGrid from '@/components/seo/TourGrid';
import SectionTitle from '@/components/SectionTitle';
import CTASection from '@/components/CTASection';
import TrustBar from '@/components/TrustBar';
import ChinaEasternSignup, { type SignupTour } from './_components/ChinaEasternSignup';
import { getPublishedChinaTours } from '@/lib/data/published-tour-catalog';
import type { Tour } from '@/lib/data/tours';

/**
 * Ad landing page for the YouTube campaign. It shows five tours straight from the
 * published catalog, so prices and dates always match the tour pages. The page carries
 * the China Eastern logo (owner's decision, airline's written confirmation of logo use is
 * still pending) and names the airline only where a tour page itself does.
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
const HERO_IMAGE =
  'https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/tours/silk-road-wall/silk-road-wall.jpg';

/**
 * Tours whose own tour page names China Eastern as the airline (checked 2026-12-07: Natural China flight MU746,
 * Legacy of China "China Eastern Airlines flight to Beijing"). The other three tour pages do not name an airline,
 * so no airline is claimed for them here until the airline confirms in writing.
 */
const CHINA_EASTERN_ON_TOUR_PAGE = new Set(['landscapes', 'imperial-heritage']);

function toSignupTour(tour: Tour): SignupTour {
  return {
    slug: tour.slug,
    name: tour.name,
    destination: tour.destination,
    tier: tour.tier,
    duration: tour.duration,
    price: tour.price,
    departures: tour.departureDates ?? [],
    departurePricing: tour.departurePricing ?? {},
    flightsChinaEastern: CHINA_EASTERN_ON_TOUR_PAGE.has(tour.slug),
    singleSupplement: tour.singleSupplement,
  };
}

function selectCampaignTours(tours: Tour[]): Tour[] {
  const found: Tour[] = [];
  for (const slug of CAMPAIGN_TOUR_SLUGS) {
    const tour = tours.find((t) => t.slug === slug);
    if (tour && !tour.soldOut) found.push(tour);
  }
  return found;
}

/** Lowest price among the tours, read from the catalog's "NZD $x,xxx" text. */
function lowestPrice(tours: Tour[]): string | null {
  const amounts = tours
    .map((t) => Number((t.price.match(/[\d,]+/)?.[0] ?? '').replace(/,/g, '')))
    .filter((n) => Number.isFinite(n) && n > 0);
  if (amounts.length === 0) return null;
  return `NZ$${Math.min(...amounts).toLocaleString('en-NZ')}`;
}

export async function generateMetadata(): Promise<Metadata> {
  return buildCtsPageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: '/china-eastern',
    ogImagePath: HERO_IMAGE,
    ogImageAlt: 'Small-group China tours from Auckland with CTS Tours',
    ogType: 'website',
    robots: { index: false, follow: true },
  });
}

export const revalidate = 15;

export default async function ChinaEasternLandingPage() {
  const campaignTours = selectCampaignTours(await getPublishedChinaTours());
  const startingPrice = lowestPrice(campaignTours);

  return (
    <>
      <section className="relative isolate flex min-h-[560px] items-end overflow-hidden text-white md:min-h-[620px]">
        <Image
          src={HERO_IMAGE}
          alt="Ancient Silk Road fortress and wall at dusk"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[60%_40%]"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/45 to-black/5 md:via-black/35"
          aria-hidden
        />
        <div className="container mx-auto px-4 pb-14 pt-24 md:pb-20">
          <div className="mb-8 inline-flex items-center gap-4 rounded-xl bg-white px-4 py-3 shadow-lg">
            <Image
              src="/images/brand/cts-logo-640.webp"
              alt="CTS Tours"
              width={160}
              height={48}
              className="h-9 w-auto"
              unoptimized
            />
            <span className="text-xl font-serif text-gray-400" aria-hidden="true">
              ×
            </span>
            <Image
              src="/images/brand/china-eastern-logo.png"
              alt="China Eastern Airlines"
              width={296}
              height={61}
              className="h-9 w-auto"
              unoptimized
            />
          </div>
          <h1 className="max-w-2xl text-4xl font-serif font-bold leading-tight md:text-6xl">
            Discover China, the small‑group way
          </h1>
          <p className="mt-5 max-w-xl text-lg font-light text-white/90 md:text-xl">
            Five expert-led journeys from Auckland
            {startingPrice ? `, from ${startingPrice} per person` : ''}. Prices and dates below match
            each tour page.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#signup"
              className="inline-block rounded-xl bg-primary px-7 py-4 text-center font-bold text-white transition-colors hover:bg-primary/90"
            >
              Register for a tour
            </a>
            <a
              href="#tours"
              className="inline-block rounded-xl border border-white/70 px-7 py-4 text-center font-bold text-white transition-colors hover:bg-white/10"
            >
              See the five tours
            </a>
            <a
              href="/contact"
              className="inline-block rounded-xl border border-white/70 px-7 py-4 text-center font-bold text-white transition-colors hover:bg-white/10"
            >
              Talk to our Auckland team
            </a>
          </div>
        </div>
      </section>

      <TrustBar />

      <div className="bg-white">
        <div id="tours" className="container mx-auto scroll-mt-20 px-4 py-16">
          <SectionTitle
            title="Choose your China journey"
            subtitle="Pick a tour to see the full itinerary, dates and price."
          />
          <TourGrid tours={campaignTours} columns={2} />
        </div>
      </div>

      <div className="bg-warm-50">
        <div id="signup" className="container mx-auto scroll-mt-20 px-4 py-16">
          <SectionTitle
            title="Register for your tour"
            subtitle="Choose a tour, check the departures and prices, then leave your details. Our Auckland team will call or email you."
          />
          <ChinaEasternSignup tours={campaignTours.map(toSignupTour)} />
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
