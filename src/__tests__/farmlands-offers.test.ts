/**
 * The Farmlands Card partner page (/farmlands) may only promote departures after May 2027
 * (owner, 2026-12-11), and its "from" prices must be the lowest price among those departures,
 * as the tour page shows them. A cheaper March or May departure must never set the headline price.
 */
import type { Tour } from '@/lib/data/tours';
import { farmlandsOffer, farmlandsOffers, farmlandsSummary, shortPrice } from '@/lib/campaigns/farmlands-2027';

const TODAY = '2026-12-11';

function tour(partial: Partial<Tour>): Tour {
  return {
    id: partial.slug ?? 'x',
    slug: 'x',
    destination: 'china',
    tier: 'discovery',
    name: 'Test',
    title: 'Test',
    shortDescription: '',
    duration: '15 Days',
    price: 'NZD $4,080',
    heroImage: '',
    isActive: true,
    highlights: [],
    itinerary: [],
    inclusions: [],
    exclusions: [],
    gallery: [],
    faqs: [],
    ...partial,
  } as Tour;
}

const bestOfChina = tour({
  slug: 'essentials',
  name: 'Best of China',
  departureDates: ['11 March 2027', '13 May 2027', '9 September 2027', '28 October 2027'],
  departurePricing: {
    '11 March 2027': 'NZD $4,080',
    '13 May 2027': 'NZD $4,080',
    '9 September 2027': 'NZD $4,380',
    '28 October 2027': 'NZD $4,380',
  },
});

describe('Farmlands offers', () => {
  it('drops March and May departures and prices from the later ones', () => {
    const offer = farmlandsOffer(bestOfChina, TODAY);
    expect(offer?.departures.map((d) => d.label)).toEqual(['9 September 2027', '28 October 2027']);
    expect(offer?.fromPrice).toBe('NZD $4,380');
  });

  it('uses the website headline price for a tour whose later departures have no own price', () => {
    // Owner 2026-12-11: all prices follow the website. Natural China's tour page shows NZD $7,999 with no
    // per-departure prices, so that is its "from" price here; the rows show no price of their own.
    const naturalChina = tour({
      slug: 'landscapes',
      tier: 'signature',
      price: 'NZD $7,999',
      departureDates: ['30 May 2027', '13 June 2027', '8 August 2027'],
      departurePricing: {},
    });
    const offer = farmlandsOffer(naturalChina, TODAY);
    expect(offer?.fromPrice).toBe('NZD $7,999');
    expect(offer?.departures).toEqual([
      { label: '13 June 2027', price: null },
      { label: '8 August 2027', price: null },
    ]);
  });

  it('takes the lowest website price when only some later departures have their own price', () => {
    const silkRoad = tour({
      slug: 'silk-road',
      tier: 'signature',
      price: 'NZD $7,999',
      departureDates: ['13 May 2027', '1 July 2027', '21 October 2027'],
      departurePricing: { '21 October 2027': 'NZD $8,499' },
    });
    const offer = farmlandsOffer(silkRoad, TODAY);
    expect(offer?.fromPrice).toBe('NZD $7,999');
    expect(offer?.departures).toEqual([
      { label: '1 July 2027', price: null },
      { label: '21 October 2027', price: 'NZD $8,499' },
    ]);
  });

  it('uses the per-departure price when every later departure has one', () => {
    const silkRoad = tour({
      slug: 'silk-road',
      tier: 'signature',
      price: 'NZD $7,999',
      departureDates: ['13 May 2027', '21 October 2027'],
      departurePricing: { '21 October 2027': 'NZD $8,499' },
    });
    expect(farmlandsOffer(silkRoad, TODAY)?.fromPrice).toBe('NZD $8,499');
  });

  it('leaves out tours with no departure after May 2027, stopovers, and sold-out tours', () => {
    const mayOnly = tour({ slug: 'may-only', departureDates: ['28 May 2027'] });
    const stopover = tour({ slug: 'stop', tier: 'stopover', departureDates: ['1 July 2027'] });
    const soldOut = tour({ slug: 'gone', soldOut: true, departureDates: ['1 July 2027'] });
    const { featured, more } = farmlandsOffers([mayOnly, stopover, soldOut, bestOfChina], TODAY);
    expect(featured.map((o) => o.tour.slug)).toEqual(['essentials']);
    expect(more).toEqual([]);
  });

  it('never lists a departure before June 2027 for any tour', () => {
    const { featured, more } = farmlandsOffers(
      [bestOfChina, tour({ slug: 'mix', departureDates: ['1 April 2027', '31 May 2027', '1 June 2027'] })],
      TODAY,
    );
    const labels = [...featured, ...more].flatMap((o) => o.departures.map((d) => d.label));
    expect(labels).not.toContain('31 May 2027');
    expect(labels).not.toContain('1 April 2027');
    expect(labels).toContain('1 June 2027');
  });

  it('removes summary sentences that name a departure or a year', () => {
    expect(
      farmlandsSummary("Beijing's Forbidden City and the Great Wall. Visa-free entry may apply; next confirmed departure 25 March 2027."),
    ).toBe("Beijing's Forbidden City and the Great Wall.");
    expect(farmlandsSummary('Confirmed 2027 group departures listed on this page.')).toBe('');
  });

  it('shortens catalog price text for display', () => {
    expect(shortPrice('NZD $4,380')).toBe('NZ$4,380');
    expect(shortPrice('NZD $2,699 per person')).toBe('NZ$2,699');
    expect(shortPrice('From NZD $4,999')).toBe('NZ$4,999');
  });
});
