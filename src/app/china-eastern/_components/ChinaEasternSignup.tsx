'use client';

import { useState } from 'react';
import TourEnquiry from '@/components/tours/TourEnquiry';
import { CTS_PHONE_DISPLAY, CTS_PHONE_HREF } from '@/lib/site';

export interface SignupTour {
  slug: string;
  name: string;
  destination: string;
  tier: string;
  duration: string;
  price: string;
  /** Departure dates from the published catalog, shown as written there. */
  departures: string[];
  /** Per-departure price text from the catalog, keyed by the departure date. */
  departurePricing: Record<string, string>;
  /** True only when the tour page itself names China Eastern as the airline. */
  flightsChinaEastern: boolean;
  /** Single room supplement text from the catalog, e.g. 'NZD $400'. */
  singleSupplement?: string;
}

const ENQUIRY_SOURCE = 'Campaign LP: China Eastern YouTube';
const ENQUIRY_CONTEXT = 'YouTube ad landing page (CTS x China Eastern joint promotion)';
const MAX_DEPARTURES_SHOWN = 6;

/**
 * Lets the visitor pick a tour, see its departures and prices, and register through the standard tour enquiry form.
 * Reusing TourEnquiry keeps validation, UTM capture and the CTS notification email identical to the tour pages.
 */
export default function ChinaEasternSignup({ tours }: { tours: SignupTour[] }) {
  const [slug, setSlug] = useState(tours[0]?.slug ?? '');
  const tour = tours.find((t) => t.slug === slug) ?? tours[0];
  if (!tour) return null;

  const shown = tour.departures.slice(0, MAX_DEPARTURES_SHOWN);

  return (
    <div className="mx-auto max-w-4xl">
      <div role="radiogroup" aria-label="Choose a tour" className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {tours.map((t) => {
          const selected = t.slug === tour.slug;
          return (
            <button
              key={t.slug}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setSlug(t.slug)}
              className={`rounded-xl border-2 p-4 text-left transition-colors ${
                selected ? 'border-primary bg-warm-50' : 'border-gray-200 bg-white hover:border-primary/50'
              }`}
            >
              <span className="block font-serif text-lg font-bold text-gray-900">{t.name}</span>
              <span className="mt-1 block text-sm text-gray-600">
                {t.duration} · {t.price}
              </span>
              {t.flightsChinaEastern && (
                <span className="mt-2 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900">
                  China Eastern Airlines flight (see tour page)
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl border border-warm-100 bg-warm-50 p-6">
        <h3 className="font-serif text-xl font-bold text-gray-900">{tour.name}: departures</h3>
        {shown.length > 0 ? (
          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {shown.map((date) => (
              <li key={date} className="flex items-center justify-between rounded-lg bg-white px-4 py-3 text-sm">
                <span className="font-medium text-gray-900">{date}</span>
                <span className="text-gray-600">{tour.departurePricing[date] ?? tour.price}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-gray-700">Departure dates are on the tour page. Register and we will confirm them with you.</p>
        )}
        {tour.departures.length > MAX_DEPARTURES_SHOWN && (
          <p className="mt-3 text-sm">
            <a
              href={`/tours/${tour.destination}/${tour.tier}/${tour.slug}`}
              className="font-semibold text-primary underline"
            >
              {`+${tour.departures.length - MAX_DEPARTURES_SHOWN} more dates on the tour page`}
            </a>
          </p>
        )}
        <p className="mt-4 text-sm text-gray-600">
          Prices are per person, twin share, as on the tour page.
          {tour.singleSupplement ? ` Single room supplement: ${tour.singleSupplement}.` : ''} Flight details are confirmed
          when you register. Connecting flights from other NZ cities are quoted separately.
        </p>
        <p className="mt-2 text-sm text-gray-600">
          Prefer to talk? Call our Auckland team on{' '}
          <a href={CTS_PHONE_HREF} className="font-semibold text-primary underline">
            {CTS_PHONE_DISPLAY}
          </a>
          .
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="mb-4 font-serif text-xl font-bold text-gray-900">Register for {tour.name}</h3>
        <TourEnquiry
          key={tour.slug}
          tourName={tour.name}
          tourSlug={tour.slug}
          destination={tour.destination}
          tier={tour.tier}
          source={ENQUIRY_SOURCE}
          enquiryContext={ENQUIRY_CONTEXT}
        />
      </div>
    </div>
  );
}
