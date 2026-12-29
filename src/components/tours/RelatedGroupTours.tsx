import Link from 'next/link';
import type { Tour } from '@/lib/data/tours';
import { shortTourName } from '@/lib/data/season-departures';
import { upcomingDepartureLabels } from '@/lib/data/tour-dates';
import { headlinePrice } from '@/lib/tour-price';

/** Links an article to the group tours that visit the place it describes. */
export default function RelatedGroupTours({ tours }: { tours: readonly Tour[] }) {
  if (tours.length === 0) return null;
  return (
    <aside aria-label="Group tours on this route" className="mt-10 rounded-xl border border-warm-200 bg-warm-50 p-6">
      <h2 className="font-serif text-2xl font-bold text-gray-900">See it on a group tour</h2>
      <ul className="mt-4 space-y-4">
        {tours.map((tour) => (
          <li key={tour.id}>
            <Link href={`/tours/${tour.destination}/${tour.tier}/${tour.slug}`} className="font-semibold text-primary hover:underline">
              {shortTourName(tour.name)}: {tour.duration} from Auckland
            </Link>
            <p className="text-gray-700">
              From {headlinePrice(tour.price)} per person
              {tour.departureDates?.length ? `. Departs ${upcomingDepartureLabels(tour.departureDates).join(', ')}` : ''}
            </p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
