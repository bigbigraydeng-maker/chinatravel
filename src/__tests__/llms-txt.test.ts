import { readFileSync } from 'fs';
import { join } from 'path';
import { DELISTED_TOURS, isDelistedUrl } from '@/lib/data/delisted-tours';

// public/llms.txt is a static file, so a delisted tour would silently stay in it.
// Durations are not compared with tours.ts: live tour data comes from Supabase and tours.ts is only the fallback.
describe('public/llms.txt', () => {
  const text = readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8');
  const urls = Array.from(text.matchAll(/\]\(([^)]+)\)/g)).map((m) => m[1]);

  it('links only to canonical site URLs', () => {
    expect(urls.length).toBeGreaterThan(0);
    urls.forEach((url) => expect(url).toMatch(/^https:\/\/www\.ctstours\.co\.nz\//));
  });

  it('links to no delisted tour', () => {
    expect(DELISTED_TOURS.length).toBeGreaterThan(0);
    expect(urls.filter((url) => isDelistedUrl(url))).toEqual([]);
  });

  it('carries no prices, which change per departure', () => {
    expect(text).not.toMatch(/\$\s?\d/);
  });
});
