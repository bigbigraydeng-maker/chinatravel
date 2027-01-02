/** @jest-environment jsdom */
import fs from 'fs';
import path from 'path';
import { fireEvent, render, screen, within } from '@testing-library/react';
import GuideExplorer from '@/components/guides/GuideExplorer';
import { toGuideSummary } from '@/components/guides/guide-hub';
import { getAllGuides } from '@/lib/data/guides';
import { GUIDE_CARD_LINES, GUIDE_REGIONS, MAP_CITIES, MAP_VIEWS, projectToMap, type MapViewName } from '@/lib/data/guide-map';
import { getTourBySlug } from '@/lib/data/tours';

const guides = getAllGuides();
const slugs = guides.map((g) => g.slug).sort();
const mapPanel = () => within(document.querySelector('[aria-live="polite"]') as HTMLElement);

describe('/guide map and region data', () => {
  it('puts every guide in exactly one region, so a new guide cannot vanish from the hub', () => {
    expect(GUIDE_REGIONS.flatMap((r) => r.guideSlugs).sort()).toEqual(slugs);
  });

  it('only points cities and card lines at guides that exist, and every city leads somewhere', () => {
    for (const city of MAP_CITIES) {
      expect(city.guideSlugs.length + (city.stays?.length ?? 0)).toBeGreaterThan(0);
      for (const slug of city.guideSlugs) expect(slugs).toContain(slug);
    }
    for (const slug of Object.keys(GUIDE_CARD_LINES)) expect(slugs).toContain(slug);
  });

  it('only offers short stays that are on sale, with the length the tour page states', () => {
    const stays = MAP_CITIES.flatMap((c) => c.stays ?? []);
    expect(stays.length).toBeGreaterThan(0);
    for (const stay of stays) {
      const [destination, tier, slug] = stay.href.split('/').slice(2);
      const tour = getTourBySlug(destination, tier, slug);
      expect(tour?.isActive).toBe(true);
      expect(stay.name.toLowerCase()).toContain((tour as { duration: string }).duration.toLowerCase());
    }
  });

  it.each(Object.keys(MAP_VIEWS) as MapViewName[])('keeps every pin and label inside the %s map', (name) => {
    const view = MAP_VIEWS[name];
    expect(fs.existsSync(path.join(process.cwd(), 'public', view.image))).toBe(true);
    for (const city of MAP_CITIES) {
      const pin = projectToMap(city.coords, view);
      for (const [x, y] of [[pin.x, pin.y], city.label[name]]) {
        expect(x).toBeGreaterThan(0);
        expect(x).toBeLessThan(view.width);
        expect(y).toBeGreaterThan(0);
        expect(y).toBeLessThan(view.height);
      }
    }
  });

  it('puts neighbours the right way round: Suzhou west of Shanghai, Guangzhou south-east of Guilin', () => {
    const at = (id: string) => projectToMap(MAP_CITIES.find((c) => c.id === id)!.coords, MAP_VIEWS.desktop);
    expect(at('suzhou').x).toBeLessThan(at('shanghai').x);
    expect(at('guangzhou').x).toBeGreaterThan(at('guilin').x);
    expect(at('guangzhou').y).toBeGreaterThan(at('guilin').y);
  });
});

describe('GuideExplorer', () => {
  beforeEach(() => {
    render(<GuideExplorer guides={guides.map(toGuideSummary)} />);
  });

  it('links to all guides from the region list without any interaction', () => {
    const hrefs = Array.from(document.querySelectorAll('[id^="guides-"] a')).map((a) => a.getAttribute('href'));
    expect(hrefs.sort()).toEqual(slugs.map((s) => `/${s}`));
  });

  it('shows the chosen city and its links', () => {
    expect(mapPanel().getByRole('heading', { name: 'Beijing' })).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: 'Guilin' })[0]);
    expect(mapPanel().getByRole('heading', { name: 'Guilin' })).toBeInTheDocument();
    expect(mapPanel().getByText('3 guides here')).toBeInTheDocument();
    expect(mapPanel().getByRole('link', { name: /Yangshuo/ })).toHaveAttribute('href', '/yangshuo-travel-guide');
    for (const button of screen.getAllByRole('button', { name: 'Guilin' })) {
      expect(button).toHaveAttribute('aria-pressed', 'true');
    }
  });

  it('offers Guangzhou as short stays, because there is no Guangzhou guide', () => {
    fireEvent.click(screen.getAllByRole('button', { name: 'Guangzhou' })[0]);
    expect(mapPanel().getByText('2 short stays here')).toBeInTheDocument();
    expect(mapPanel().getByRole('link', { name: /Guangzhou, 3 days/ })).toHaveAttribute('href', '/tours/china/stopover/guangzhou');
  });

  it('reports guides opened from the map in the same event as the list', () => {
    const gtag = jest.fn();
    window.gtag = gtag;
    fireEvent.click(mapPanel().getByRole('link', { name: /Great Wall/ }));
    expect(gtag).toHaveBeenCalledWith(
      'event',
      'guide_hub_guide_open',
      expect.objectContaining({ guide_slug: 'great-wall-travel-guide', placement: 'map' }),
    );
  });

  it.each(['xian', "xi'an", 'Xi’an '])('finds the Xi’an guides when someone types "%s"', (term) => {
    fireEvent.change(screen.getByPlaceholderText('Search destinations…'), { target: { value: term } });
    const results = Array.from(document.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(results).toEqual(expect.arrayContaining(['/xian-travel-guide', '/xian-city-wall-travel-guide']));
  });

  it('treats a search of only spaces as no search', () => {
    fireEvent.change(screen.getByPlaceholderText('Search destinations…'), { target: { value: '   ' } });
    expect(screen.getByRole('heading', { name: /All 30 guides by region/ })).toBeInTheDocument();
  });

  it('still searches and filters the whole library', () => {
    fireEvent.change(screen.getByPlaceholderText('Search destinations…'), { target: { value: 'west lake' } });
    expect(screen.getByText(/1 guide found/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /West Lake/ })).toHaveAttribute('href', '/west-lake-travel-guide');
    fireEvent.change(screen.getByPlaceholderText('Search destinations…'), { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: 'Yunnan' }));
    expect(screen.getByText('5 guides found')).toBeInTheDocument();
  });
});
