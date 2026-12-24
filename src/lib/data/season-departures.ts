import type { Tour } from '@/lib/data/tours';
import { aucklandToday, computeReturnDate, parseDepartureDate } from '@/lib/data/tour-dates';
import { headlinePrice } from '@/lib/tour-price';

/** The season the China tour hub pages are currently promoting. Everything built from it disappears once it has passed. */
export const PROMOTED_SEASON = { from: '2027-03-01', to: '2027-05-31', label: 'March to May 2027' } as const;

export interface SeasonDeparture {
  key: string;
  href: string;
  slug: Tour['slug'];
  tourName: string;
  departs: string;
  returns: string | null;
  duration: Tour['duration'];
  price: string;
  /** ISO day, for sorting and month grouping. */
  day: string;
}

/** "China Discovery — Best of China" reads as "Best of China" where the collection is not the point. */
export function shortTourName(name: string): string {
  return name.replace(/^China (?:Signature|Discovery)\s+—\s+/, '');
}

/** Scheduled China group departures inside the season that have not left yet, earliest first. */
export function seasonDepartures(
  tours: readonly Tour[],
  season: { from: string; to: string } = PROMOTED_SEASON,
  today: string = aucklandToday(),
): SeasonDeparture[] {
  return tours
    .filter((tour) => tour.destination === 'china' && tour.tier !== 'stopover' && tour.isActive && !tour.soldOut)
    .flatMap((tour) => (tour.departureDates ?? []).flatMap((departs) => {
      const day = parseDepartureDate(departs)?.toISOString().slice(0, 10);
      if (!day || day < today || day < season.from || day > season.to) return [];
      return [{
        key: `${tour.tier}/${tour.slug}/${day}`,
        href: `/tours/${tour.destination}/${tour.tier}/${tour.slug}`,
        slug: tour.slug,
        tourName: shortTourName(tour.name),
        departs,
        returns: computeReturnDate(departs, tour.duration),
        duration: tour.duration,
        price: headlinePrice(tour.departurePricing?.[departs] ?? tour.price),
        day,
      }];
    }))
    .sort((a, b) => a.day.localeCompare(b.day) || a.tourName.localeCompare(b.tourName));
}

const monthName = (day: string) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-NZ', { month: 'long', timeZone: 'UTC' });

/** "March and May 2027": only months that really have a departure. Assumes one calendar year, as the season does. */
export function departureMonthsPhrase(rows: readonly SeasonDeparture[]): string {
  const months = [...new Set(rows.map((row) => monthName(row.day)))];
  if (months.length === 0) return '';
  const list = months.length === 1 ? months[0] : `${months.slice(0, -1).join(', ')} and ${months[months.length - 1]}`;
  return `${list} ${rows[0].day.slice(0, 4)}`;
}

/** Search description for /china-tours-from-new-zealand. */
export function chinaToursFromNzDescription(tours: readonly Tour[], today?: string): string {
  const rows = seasonDepartures(tours, PROMOTED_SEASON, today);
  const lead = 'China tours from New Zealand with return flights from Auckland.';
  if (rows.length === 0) return `${lead} Compare group tour routes, prices and departure dates.`;
  const amount = (price: string) => Number(price.replace(/[^\d]/g, '')) || Number.POSITIVE_INFINITY;
  const cheapest = rows.reduce((a, b) => (amount(b.price) < amount(a.price) ? b : a)).price;
  return `${lead} ${departureMonthsPhrase(rows)} group departures, from ${cheapest} per person. Compare routes and dates.`;
}

const MAY_HIGHLIGHTS = ['essentials', 'silk-road', 'shanghai-surroundings'];

/** Search description for /china-tours. Names a May tour only while that departure is on sale. */
export function chinaToursDescription(tours: readonly Tour[], today?: string): string {
  const mayRows = seasonDepartures(tours, { from: '2027-05-01', to: PROMOTED_SEASON.to }, today);
  const names = MAY_HIGHLIGHTS.flatMap((slug) => mayRows.find((row) => row.slug === slug)?.tourName ?? []);
  const lead = 'Compare CTS China group tours by route, price and date.';
  if (names.length < 2) return `${lead} Return flights from Auckland and an Auckland-based team.`;
  return `${lead} May 2027 departures include ${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}. Auckland-based team.`;
}
