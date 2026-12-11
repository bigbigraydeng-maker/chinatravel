'use client';

import { useState } from 'react';
import TourEnquiry from '@/components/tours/TourEnquiry';
import { CTS_PHONE_DISPLAY, CTS_PHONE_HREF } from '@/lib/site';

export interface FarmlandsEnquiryTour {
  slug: string;
  name: string;
  destination: string;
  tier: string;
  duration: string;
  /** Null when the catalog has no confirmed price for the tour's later departures. */
  fromPrice: string | null;
}

const ENQUIRY_SOURCE = 'Campaign LP: Farmlands Card Start Sharp 2027';
const ENQUIRY_CONTEXT = 'Farmlands Card x CTS Tours partner landing page (/farmlands)';

/**
 * Pick a tour, then send the standard tour enquiry. Reusing TourEnquiry keeps validation,
 * UTM capture (utm_source=farmlands from the Farmlands links) and the CTS notification email
 * identical to the tour pages.
 */
export default function FarmlandsEnquiry({ tours }: { tours: FarmlandsEnquiryTour[] }) {
  const [slug, setSlug] = useState(tours[0]?.slug ?? '');
  const tour = tours.find((t) => t.slug === slug) ?? tours[0];
  if (!tour) return null;

  return (
    <div className="mx-auto max-w-3xl">
      <label htmlFor="farmlands-tour" className="mb-2 block text-sm font-semibold text-gray-900">
        Which tour are you interested in?
      </label>
      <select
        id="farmlands-tour"
        value={tour.slug}
        onChange={(e) => setSlug(e.target.value)}
        className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-base text-gray-900 focus:border-primary focus:outline-none"
      >
        {tours.map((t) => (
          <option key={t.slug} value={t.slug}>
            {t.name} · {t.duration}{t.fromPrice ? ` · from ${t.fromPrice}` : ''}
          </option>
        ))}
      </select>

      <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="mb-4 font-serif text-xl font-bold text-gray-900">Enquire about {tour.name}</h3>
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

      <p className="mt-4 text-center text-sm text-gray-600">
        Prefer to talk? Call our Auckland team on{' '}
        <a href={CTS_PHONE_HREF} className="font-semibold text-primary underline">
          {CTS_PHONE_DISPLAY}
        </a>
        .
      </p>
    </div>
  );
}
