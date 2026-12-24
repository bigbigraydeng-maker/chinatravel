import Link from 'next/link';
import type { Tour } from '@/lib/data/tours';
import { PROMOTED_SEASON, seasonDepartures } from '@/lib/data/season-departures';

/**
 * Dates and prices of the promoted season, read from the published tour records.
 * Shows no seat counts: the data has none. Renders nothing once the season has passed.
 */
export default function SeasonDepartureTable({ tours }: { tours: readonly Tour[] }) {
  const rows = seasonDepartures(tours);
  if (rows.length === 0) return null;

  return (
    <section id="season-departures" aria-labelledby="season-departures-heading">
      <h2 id="season-departures-heading" className="text-3xl font-serif font-bold text-gray-900 mb-4">
        China Tours Departing {PROMOTED_SEASON.label}
      </h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        Scheduled group departures from Auckland. Prices are per person, twin share. Contact us to check
        availability for your date.
      </p>
      <div className="overflow-x-auto rounded-xl border border-warm-200 shadow-sm">
        <table className="w-full text-sm bg-white">
          <thead className="bg-warm-50 text-gray-900">
            <tr>
              <th scope="col" className="text-left px-3 py-3 font-bold sm:px-4">Departs</th>
              <th scope="col" className="hidden text-left px-4 py-3 font-bold sm:table-cell">Returns</th>
              <th scope="col" className="text-left px-3 py-3 font-bold sm:px-4">Tour</th>
              <th scope="col" className="hidden text-left px-4 py-3 font-bold sm:table-cell">Days</th>
              <th scope="col" className="text-left px-3 py-3 font-bold sm:px-4">From</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className="border-t border-warm-100">
                <td className="px-3 py-3 text-gray-900 sm:whitespace-nowrap sm:px-4">{row.departs}</td>
                <td className="hidden px-4 py-3 text-gray-700 sm:table-cell sm:whitespace-nowrap">{row.returns ?? 'On request'}</td>
                <td className="px-3 py-3 font-semibold sm:px-4">
                  <Link href={row.href} className="text-primary hover:underline">{row.tourName}</Link>
                </td>
                <td className="hidden px-4 py-3 text-gray-700 sm:table-cell sm:whitespace-nowrap">{row.duration}</td>
                <td className="px-3 py-3 font-semibold text-gray-900 whitespace-nowrap sm:px-4">{row.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
