import type { Tour } from '@/lib/data/tours';
import { departures, priceNumber } from '@/lib/tour-discovery';
import { aucklandToday } from '@/lib/data/tour-dates';

/**
 * Farmlands Card "Start Sharp" 2027 partner landing page (/farmlands).
 *
 * The owner's rule (2026-12-11): this page may only promote departures after May 2027, so the
 * earliest departure it shows is 1 June 2027. Everything else (tours, dates, prices) comes from
 * the published ME catalog, so prices always match the tour pages.
 */
export const FARMLANDS_EARLIEST_DEPARTURE = '2027-06-01';

/** Featured in the Farmlands artwork: Best of China (eDM 1) and A Tale of Two Cities (eDM 2). */
export const FARMLANDS_FEATURED_SLUGS = ['essentials', 'beijing-xian'] as const;

export interface FarmlandsDeparture {
  label: string;
  /** The catalog's own price for this departure; null when the catalog gives none for it. */
  price: string | null;
}

export interface FarmlandsOffer {
  tour: Tour;
  /** Departures on or after the cutoff, earliest first, each with the price the tour page shows for it. */
  departures: FarmlandsDeparture[];
  /**
   * Lowest price among those departures, exactly as the catalog writes it (e.g. 'NZD $4,380').
   * Null unless every one of them has its own catalog price: the tour's headline price belongs to its
   * earliest departure (often March or May), so it must not be claimed for the later ones.
   */
  fromPrice: string | null;
}

/** The tour's departures from the cutoff onwards, or null when it has none (it then must not appear). */
export function farmlandsOffer(tour: Tour, today: string = aucklandToday()): FarmlandsOffer | null {
  const cutoff = today > FARMLANDS_EARLIEST_DEPARTURE ? today : FARMLANDS_EARLIEST_DEPARTURE;
  const eligible = departures(tour, cutoff);
  if (eligible.length === 0) return null;

  const priced = eligible.map(({ label }) => ({ label, price: tour.departurePricing?.[label] ?? null }));
  const prices = priced.map((d) => d.price);
  const from = prices.every((p): p is string => p !== null)
    ? prices.reduce((a, b) => ((priceNumber(b) ?? Infinity) < (priceNumber(a) ?? Infinity) ? b : a))
    : null;

  return { tour, departures: priced, fromPrice: from };
}

/** Splits catalog tours into the two featured tours and every other group tour with eligible departures. */
export function farmlandsOffers(tours: Tour[], today: string = aucklandToday()) {
  const offers = tours
    .filter((t) => t.destination === 'china' && t.tier !== 'stopover')
    .map((t) => farmlandsOffer(t, today))
    .filter((o): o is FarmlandsOffer => o !== null);

  const featured = FARMLANDS_FEATURED_SLUGS
    .map((slug) => offers.find((o) => o.tour.slug === slug))
    .filter((o): o is FarmlandsOffer => o !== undefined);
  const featuredSlugs = new Set<string>(FARMLANDS_FEATURED_SLUGS);
  const tierOrder: Record<Tour['tier'], number> = { signature: 0, discovery: 1, stopover: 2 };
  const more = offers
    .filter((o) => !featuredSlugs.has(o.tour.slug))
    .sort((a, b) => tierOrder[a.tour.tier] - tierOrder[b.tour.tier]);

  return { featured, more };
}

/**
 * Catalog summaries sometimes name departures ("next confirmed departure 25 March 2027"),
 * which this page must not show. Drop every sentence that mentions a year or a departure.
 */
export function farmlandsSummary(text: string): string {
  return text
    .split(/(?<=[.!?])\s+/)
    .filter((sentence) => !/\b20\d\d\b|depart/i.test(sentence))
    .join(' ')
    .trim();
}

/** 'NZD $4,380' -> 'NZ$4,380'; leaves any other wording untouched. */
export function shortPrice(price: string): string {
  return price.replace(/^from\s+/i, '').replace(/^NZD\s*\$/i, 'NZ$').replace(/\s*per person$/i, '');
}
