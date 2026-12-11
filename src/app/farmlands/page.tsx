import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { buildCtsPageMetadata } from '@/lib/seo-metadata';
import SectionTitle from '@/components/SectionTitle';
import TourTierCard from '@/components/TourTierCard';
import TrustBar from '@/components/TrustBar';
import FarmlandsEnquiry from './_components/FarmlandsEnquiry';
import { getPublishedChinaTours } from '@/lib/data/published-tour-catalog';
import { tourUrl } from '@/lib/tour-discovery';
import { farmlandsOffers, farmlandsSummary, shortPrice, type FarmlandsOffer } from '@/lib/campaigns/farmlands-2027';

/**
 * Partner landing page for the Farmlands Card "Start Sharp" campaign (Feb–Mar 2027).
 * Every link in the Farmlands eDMs, tiles and ads points here with utm_source=farmlands.
 *
 * Rules from the owner (2026-12-11): only departures after May 2027, no mention of paying with
 * the Farmlands Card, tours and prices straight from the published catalog. The Farmlands Card logo
 * is not shown: their Card Partner Guidelines have not been read yet, so the partner name is set in
 * text only. Add the logo next to the CTS logo once the guidelines allow it.
 */

const TITLE = 'Farmlands Card × CTS Tours: Small-Group China Tours';
const DESCRIPTION =
  'Time off the farm? See China. Expert-led small-group tours from Auckland with CTS Tours, featured for Farmlands Cardholders.';
const HERO_IMAGE =
  'https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/tours/great-wall-mist/great-wall-mist.jpg';
const MAX_DEPARTURES_SHOWN = 6;
/** Shown when the catalog has no price of its own for every departure from June 2027. */
const PRICE_ON_ENQUIRY = 'Price on enquiry';

export async function generateMetadata(): Promise<Metadata> {
  return buildCtsPageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: '/farmlands',
    ogImagePath: HERO_IMAGE,
    ogImageAlt: 'The Great Wall of China in morning mist',
    ogType: 'website',
    robots: { index: false, follow: true },
  });
}

export const revalidate = 15;

function routeOf(offer: FarmlandsOffer): string[] {
  return Array.from(
    new Set(offer.tour.itinerary.map((day) => day.title).filter((title) => /^[A-Z][a-z]+/.test(title))),
  ).slice(0, 5);
}

function FeaturedTour({ offer }: { offer: FarmlandsOffer }) {
  const { tour } = offer;
  const shown = offer.departures.slice(0, MAX_DEPARTURES_SHOWN);
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-warm-100 bg-white shadow-md">
      <div className="relative aspect-[16/9]">
        <Image
          src={tour.heroImage}
          alt={tour.name}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-secondary">
          {tour.tier === 'signature' ? 'Signature' : 'Discovery'} · {tour.duration}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-bold text-gray-900 md:text-3xl">{tour.name}</h3>
        <p className="mt-3 text-gray-600">{farmlandsSummary(tour.shortDescription)}</p>
        {offer.fromPrice ? (
          <p className="mt-5 text-gray-900">
            <span className="text-sm text-gray-600">From </span>
            <span className="text-3xl font-bold text-primary">{shortPrice(offer.fromPrice)}</span>
            <span className="text-sm text-gray-600"> per person, twin share</span>
          </p>
        ) : (
          <p className="mt-5 text-lg font-bold text-primary">{PRICE_ON_ENQUIRY}</p>
        )}
        <h4 className="mt-6 text-sm font-semibold text-gray-900">Departures</h4>
        <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {shown.map((d) => (
            <li key={d.label} className="flex items-center justify-between rounded-lg bg-warm-50 px-4 py-2.5 text-sm">
              <span className="font-medium text-gray-900">{d.label}</span>
              <span className="text-gray-700">{d.price ? shortPrice(d.price) : 'Price on enquiry'}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-3 pt-2 sm:flex-row md:mt-auto">
          <Link
            href={tourUrl(tour)}
            className="rounded-xl border-2 border-primary px-6 py-3 text-center font-bold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            See the full itinerary
          </Link>
          <a
            href="#enquire"
            className="rounded-xl bg-primary px-6 py-3 text-center font-bold text-white transition-colors hover:bg-primary/90"
          >
            Enquire now
          </a>
        </div>
      </div>
    </article>
  );
}

export default async function FarmlandsLandingPage() {
  const { featured, more } = farmlandsOffers(await getPublishedChinaTours());
  const enquiryTours = [...featured, ...more].map((o) => ({
    slug: o.tour.slug,
    name: o.tour.name,
    destination: o.tour.destination,
    tier: o.tour.tier,
    duration: o.tour.duration,
    fromPrice: o.fromPrice ? shortPrice(o.fromPrice) : null,
  }));

  return (
    <>
      <section className="relative isolate flex min-h-[560px] items-end overflow-hidden text-white md:min-h-[620px]">
        <Image
          src={HERO_IMAGE}
          alt="The Great Wall of China in morning mist"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/50 to-black/10"
          aria-hidden
        />
        <div className="container mx-auto px-4 pb-14 pt-24 md:pb-20">
          <div className="mb-8 inline-flex items-center gap-3 rounded-xl bg-white px-4 py-3 md:gap-4 shadow-lg">
            <Image
              src="/images/brand/cts-logo-640.webp"
              alt="CTS Tours"
              width={160}
              height={48}
              className="h-7 w-auto md:h-9"
              unoptimized
            />
            <span className="font-serif text-xl text-gray-400" aria-hidden="true">
              ×
            </span>
            <span className="whitespace-nowrap text-base font-bold text-gray-900 md:text-lg">Farmlands Card</span>
          </div>
          <h1 className="max-w-4xl font-serif text-4xl font-bold leading-tight md:text-6xl">
            Time off the farm? See China.
          </h1>
          <p className="mt-5 max-w-xl text-lg font-light text-white/90 md:text-xl">
            Small-group tours from Auckland, led by people who know China. Pick a 2027 departure and our Auckland team
            will look after the rest.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#featured"
              className="inline-block rounded-xl bg-primary px-7 py-4 text-center font-bold text-white transition-colors hover:bg-primary/90"
            >
              See the tours
            </a>
            <a
              href="#enquire"
              className="inline-block rounded-xl border border-white/70 px-7 py-4 text-center font-bold text-white transition-colors hover:bg-white/10"
            >
              Enquire now
            </a>
          </div>
        </div>
      </section>

      <TrustBar />

      <div className="bg-white">
        <div id="featured" className="container mx-auto scroll-mt-20 px-4 py-16">
          <SectionTitle
            title="Featured for Farmlands Cardholders"
            subtitle="Two small-group journeys, with prices and dates as on each tour page."
          />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {featured.map((offer) => (
              <FeaturedTour key={offer.tour.slug} offer={offer} />
            ))}
          </div>
        </div>
      </div>

      {more.length > 0 && (
        <div className="bg-warm-50">
          <div id="more-tours" className="container mx-auto scroll-mt-20 px-4 py-16">
            <SectionTitle
              title="More China tours for 2027"
              subtitle="Including our Signature series. Pick a tour to see the full itinerary."
            />
            <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:grid-cols-3">
              {more.map((offer) => (
                <TourTierCard
                  key={offer.tour.slug}
                  title={offer.tour.name}
                  description={farmlandsSummary(offer.tour.shortDescription)}
                  duration={offer.tour.duration}
                  price={offer.fromPrice ? `From ${shortPrice(offer.fromPrice)}` : PRICE_ON_ENQUIRY}
                  image_url={offer.tour.heroImage}
                  slug={offer.tour.slug}
                  tier={offer.tour.tier}
                  destination={offer.tour.destination}
                  isPremium={offer.tour.tier === 'signature'}
                  route={routeOf(offer)}
                  departure={
                    offer.departures.length > 1
                      ? `${offer.departures[0].label} +${offer.departures.length - 1} more`
                      : offer.departures[0].label
                  }
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div className={more.length > 0 ? 'bg-white' : 'bg-warm-50'}>
        <div id="enquire" className="container mx-auto scroll-mt-20 px-4 py-16">
          <SectionTitle
            title="Enquire about a tour"
            subtitle="Leave your details and our Auckland team will call or email you. No obligation."
          />
          <FarmlandsEnquiry tours={enquiryTours} />
          <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-gray-500">
            Prices are per person, twin share, and match each tour page. Subject to availability.
          </p>
        </div>
      </div>
    </>
  );
}
