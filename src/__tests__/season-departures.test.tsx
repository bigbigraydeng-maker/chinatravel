/**
 * WHY: the China tour hub pages print a season of dates and prices, and Google shows their descriptions.
 * A departed, sold-out or wrongly priced date there misleads a customer, and staff wording must not come back.
 */
import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import SeasonDepartureTable from '@/components/tours/SeasonDepartureTable';
import { relatedToursForArticle } from '@/lib/data/blog-related-tours';
import { chinaToursDescription, chinaToursFromNzDescription, departureMonthsPhrase, seasonDepartures } from '@/lib/data/season-departures';
import { tours as fallbackTours, type Tour } from '@/lib/data/tours';
import { resolvePublishedTourCopyTokens } from '@/lib/data/tour-copy';

const tour = (over: Partial<Tour>): Tour => ({
  ...fallbackTours[0], destination: 'china', tier: 'discovery', isActive: true, soldOut: false,
  departureDates: [], departurePricing: {}, ...over,
});
const TODAY = '2026-12-24';
const shanghai = tour({
  slug: 'shanghai-surroundings', name: 'China Discovery — Shanghai & Beyond', duration: '10 Days', price: 'From NZD $2,699 per person',
  departureDates: ['5 November 2027', '25 May 2027', '25 March 2027'], departurePricing: { '25 May 2027': 'NZD $2,899' },
});
const best = tour({ slug: 'essentials', name: 'China Discovery — Best of China', duration: '15 Days', price: 'NZD $4,080', departureDates: ['13 May 2027'] });
const silk = tour({ tier: 'signature', slug: 'silk-road', name: 'China Signature — Silk Road', duration: '18 Days', price: 'NZD $7,999', departureDates: ['13 May 2027'] });
const all = [shanghai, best, silk];

afterEach(() => jest.useRealTimers());

describe('seasonDepartures', () => {
  it('lists only the season, earliest first, with the price of that date', () => {
    expect(seasonDepartures(all, undefined, TODAY).map((r) => [r.departs, r.tourName, r.returns, r.price])).toEqual([
      ['25 March 2027', 'Shanghai & Beyond', '3 April 2027', 'NZD $2,699'],
      ['13 May 2027', 'Best of China', '27 May 2027', 'NZD $4,080'],
      ['13 May 2027', 'Silk Road', '30 May 2027', 'NZD $7,999'],
      ['25 May 2027', 'Shanghai & Beyond', '3 June 2027', 'NZD $2,899'],
    ]);
  });

  it('leaves out departed, sold-out, inactive and stopover tours', () => {
    expect(seasonDepartures([shanghai], undefined, '2027-03-26').map((r) => r.departs)).toEqual(['25 May 2027']);
    for (const over of [{ soldOut: true }, { isActive: false }, { tier: 'stopover' as const }]) {
      expect(seasonDepartures([{ ...best, ...over }], undefined, TODAY)).toEqual([]);
    }
  });

  it('names only months that have a departure', () => {
    expect(departureMonthsPhrase(seasonDepartures(all, undefined, TODAY))).toBe('March and May 2027');
  });
});

describe('search descriptions', () => {
  it('describe what is on sale now and fit a search result', () => {
    const nz = chinaToursFromNzDescription(all, TODAY);
    const hub = chinaToursDescription(all, TODAY);
    expect(nz).toContain('March and May 2027 group departures, from NZD $2,699 per person');
    expect(hub).toContain('Best of China, Silk Road and Shanghai & Beyond');
    expect(nz.length).toBeLessThanOrEqual(165);
    expect(hub.length).toBeLessThanOrEqual(165);
  });

  it('stop mentioning the season once it has passed, or a tour once it sells out', () => {
    expect(chinaToursFromNzDescription(all, '2027-06-01')).not.toMatch(/2027/);
    expect(chinaToursDescription(all, '2027-06-01')).not.toMatch(/2027/);
    expect(chinaToursDescription([shanghai, best, { ...silk, soldOut: true }], TODAY)).not.toContain('Silk Road');
  });
});

describe('SeasonDepartureTable', () => {
  it('links each date to its tour and disappears after the season', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-12-24T00:00:00Z').getTime());
    const { unmount } = render(<SeasonDepartureTable tours={all} />);
    expect(screen.getByRole('link', { name: 'Silk Road' })).toHaveAttribute('href', '/tours/china/signature/silk-road');
    unmount();
    jest.setSystemTime(new Date('2027-06-02T00:00:00Z').getTime());
    expect(render(<SeasonDepartureTable tours={all} />).container).toBeEmptyDOMElement();
  });
});

it('blog posts link only to tours that are on sale', () => {
  expect(relatedToursForArticle('forbidden-city-insider-tips', all).map((t) => t.slug)).toEqual(['essentials']);
  expect(relatedToursForArticle('forbidden-city-insider-tips', [{ ...best, soldOut: true }])).toEqual([]);
});

it('Chongqing and Chengdu articles lead to the May tours that go there', () => {
  const may = [
    tour({ slug: 'china-unveiled' }),
    tour({ tier: 'signature', slug: 'landscapes' }),
    tour({ tier: 'signature', slug: 'imperial-heritage' }),
  ];
  const slugs = (article: string) => relatedToursForArticle(article, may).map((t) => t.slug);
  expect(slugs('liziba-monorail-chongqing-guide')).toEqual(['china-unveiled', 'landscapes']);
  expect(slugs('chengdu-panda-sanctuary')).toEqual(['landscapes', 'imperial-heritage']);
});

it('does not print "from" twice when the stored price already starts with From', () => {
  const copy = 'Tours from [[TOUR_PRICE:discovery:essentials]].';
  expect(resolvePublishedTourCopyTokens(copy, [{ ...best, price: 'From NZD $4,080' }])).toBe('Tours from NZD $4,080.');
  expect(resolvePublishedTourCopyTokens(copy, [best])).toBe('Tours from NZD $4,080.');
});

it('customer pages never mention the internal system by its initials', () => {
  const files = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? (e.name === '__tests__' ? [] : files(p)) : p.endsWith('.tsx') ? [p] : [];
  });
  const hits = ['src/app', 'src/components'].flatMap(files)
    .filter((f) => /\bME (?:publication|published|version|catalogue|tour records)\b|\bpublished ME\b|(?:from|in|by CTS in) ME\b[.`'"]/.test(
      fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')));
  expect(hits).toEqual([]);
});
