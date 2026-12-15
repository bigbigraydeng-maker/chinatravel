import * as route from '@/app/campaigns/[tour]/page';
import AdLandingPage from '@/components/ad-landing/AdLandingPage';
import { AD_LANDING_CONFIGS } from '@/lib/ad-landing/configs';
import { getPublishedTourBySlug } from '@/lib/data/published-tour-catalog';

jest.mock('@/lib/data/published-tour-catalog', () => {
  const actual = jest.requireActual<typeof import('@/lib/data/published-tour-catalog')>('@/lib/data/published-tour-catalog');
  return { ...actual, getPublishedTourBySlug: jest.fn(actual.getPublishedTourBySlug) };
});

const actualGetPublishedTourBySlug = jest.requireActual<typeof import('@/lib/data/published-tour-catalog')>('@/lib/data/published-tour-catalog').getPublishedTourBySlug;
const mockedGetPublishedTourBySlug = getPublishedTourBySlug as jest.MockedFunction<typeof getPublishedTourBySlug>;

afterEach(() => {
  mockedGetPublishedTourBySlug.mockImplementation(actualGetPublishedTourBySlug);
});

const CONFIG = AD_LANDING_CONFIGS[0];
const KEY = CONFIG.pathKey;

/** Next's notFound() throws an error whose digest is 'NEXT_NOT_FOUND'. */
async function notFoundError(call: () => unknown): Promise<{ digest?: string } | null> {
  try {
    await call();
  } catch (error) {
    return error as { digest?: string };
  }
  return null;
}

describe('ad landing route', () => {
  // A page baked at build time while the catalogue could not be read stays a 404 even after the catalogue
  // recovers (2026-12-16, /campaigns/shanghai-surroundings). Like the tour page, render on request instead.
  it('is never baked at build time, so a catalogue miss during a build cannot stick as a 404', () => {
    expect('generateStaticParams' in route).toBe(false);
    expect('dynamicParams' in route).toBe(false);
  });

  it('serves every configured path key and nothing else', async () => {
    for (const config of AD_LANDING_CONFIGS) {
      const element = await route.default({ params: { tour: config.pathKey } });
      expect(element.props.config.pathKey).toBe(config.pathKey);
    }
    const error = await notFoundError(() => route.default({ params: { tour: 'best-of-china-x' } }));
    expect(error?.digest).toContain('NEXT_NOT_FOUND');
  });

  it('refreshes on a timer, so a departure that has left drops off by itself', () => {
    expect(typeof route.revalidate).toBe('number');
    expect(route.revalidate).toBeGreaterThan(0);
    expect(route.revalidate).toBeLessThanOrEqual(86400);
  });

  it('tells search engines not to list or follow the page', async () => {
    const metadata = await route.generateMetadata({ params: { tour: KEY } });
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });

  it('does not point a canonical link at another page', async () => {
    const metadata = await route.generateMetadata({ params: { tour: KEY } });
    expect(metadata.alternates).toBeUndefined();
  });

  it('uses the tour name as the title', async () => {
    const tour = await actualGetPublishedTourBySlug('china', CONFIG.tour.tier, CONFIG.tour.slug);
    expect(tour).toBeDefined();
    const metadata = await route.generateMetadata({ params: { tour: KEY } });
    expect(typeof metadata.title).toBe('string');
    expect(metadata.title).toContain(tour?.name);
  });

  it('is not listed even for an unknown path', async () => {
    const metadata = await route.generateMetadata({ params: { tour: 'no-such-path' } });
    expect(metadata.robots).toEqual({ index: false, follow: false });
    expect(metadata.title).toBe('Not found');
  });

  it('renders the page for a known path', async () => {
    const element = await route.default({ params: { tour: KEY } });
    expect(element.type).toBe(AdLandingPage);
    expect(element.props.config.pathKey).toBe(KEY);
    expect(element.props.tour.slug).toBe(CONFIG.tour.slug);
  });

  it('is a 404 for an unknown path', async () => {
    const error = await notFoundError(() => route.default({ params: { tour: 'no-such-path' } }));
    expect(error?.digest).toContain('NEXT_NOT_FOUND');
  });

  it('is a 404 when the tour is sold out, inactive or missing', async () => {
    const real = await actualGetPublishedTourBySlug('china', CONFIG.tour.tier, CONFIG.tour.slug);
    expect(real).toBeDefined();
    if (!real) return;

    const cases: Array<() => ReturnType<typeof actualGetPublishedTourBySlug>> = [
      async () => ({ ...real, soldOut: true }),
      async () => ({ ...real, isActive: false }),
      async () => undefined,
    ];

    for (const makeTour of cases) {
      mockedGetPublishedTourBySlug.mockImplementation(makeTour);

      const error = await notFoundError(() => route.default({ params: { tour: KEY } }));
      expect(error?.digest).toContain('NEXT_NOT_FOUND');

      const metadata = await route.generateMetadata({ params: { tour: KEY } });
      expect(metadata.robots).toEqual({ index: false, follow: false });
    }
  });
});
