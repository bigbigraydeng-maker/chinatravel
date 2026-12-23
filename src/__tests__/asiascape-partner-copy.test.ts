/**
 * AsiaScape Holidays is CTS Tours' China ground PARTNER (PM decision 2026-12-22/23).
 * Public copy must not claim CTS runs the China ground operation itself, and the
 * partner blocks must stay on the pages the PM approved in the mockup.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = join(__dirname, '..', '..');
const read = (p: string) => readFileSync(join(ROOT, p), 'utf8');

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name === '__tests__' || name === 'node_modules') continue;
      walk(full, out);
    } else if (/\.(tsx?|mdx?)$/.test(name)) out.push(full);
  }
  return out;
}

// Phrases that said CTS operates China itself. Customer testimonials are quoted
// verbatim and are the only allowed exception (ReviewMarquee).
const OLD_CLAIMS: RegExp[] = [
  /direct china operations/i,
  /no middlemen/i,
  /direct (on-?the-?ground |on-ground )?(china )?operations?/i,
  /china-direct operations/i,
  /own guides every city/i,
  /own ground (team|operations)/i,
  /not subcontracted/i,
  /we run ourselves/i,
  /design and operate (every|our own)/i,
];

describe('old direct-operations claims are gone from public source', () => {
  const files = walk(join(ROOT, 'src')).filter((f) => !f.endsWith('ReviewMarquee.tsx'));
  it.each(OLD_CLAIMS.map((r) => [r.source, r] as const))('no match for %s', (_n, re) => {
    const hits = files.filter((f) => re.test(readFileSync(f, 'utf8'))).map((f) => relative(ROOT, f));
    expect(hits).toEqual([]);
  });
});

describe('partner blocks stay where the PM approved them', () => {
  it('shows the partner strip on both China tour layouts and all three campaign pages', () => {
    for (const p of [
      'src/app/tours/[destination]/[tier]/[tour]/page.tsx',
      'src/components/upgrade/UpgradedTourPage.tsx',
      'src/app/campaigns/october-2026/[slug]/page.tsx',
      'src/app/campaigns/fire-fuzz/page.tsx',
      'src/app/campaigns/best-of-china/page.tsx',
    ]) {
      expect(read(p)).toContain('<TourPartnerStrip');
    }
  });

  it('puts the ground-partner line under What\'s Included for China tours', () => {
    expect(read('src/components/tours/TourInclusions.tsx')).toContain('<InclusionsPartnerNote');
    expect(read('src/components/partner/AsiaScapePartner.tsx')).toContain(
      'Guides, drivers and ground arrangements in China by our partner AsiaScape Holidays.',
    );
  });

  it('uses the approved trust bar and footer wording', () => {
    const bar = read('src/components/TrustBar.tsx');
    expect(bar).toContain("title: 'China Ground Partner'");
    expect(bar).toContain("description: 'AsiaScape Holidays'");
    expect(read('src/components/Footer.tsx')).toContain('alt="AsiaScape Holidays"');
  });

  it('renders the partnership block on China Tours without any outbound link (ad landing page)', () => {
    expect(read('src/app/china-tours/page.tsx')).toContain('<ChinaPartnershipSection');
    const comp = read('src/components/partner/AsiaScapePartner.tsx');
    const section = comp.slice(comp.indexOf('export function ChinaPartnershipSection'));
    expect(section).not.toMatch(/<Link|<a\s|href=/);
  });

  it('has "Our Partner" (not "Our Brands") on the About page', () => {
    const about = read('src/app/about/page.tsx');
    expect(about).toContain('Our Partner');
    expect(about).not.toContain('Our Brands');
    expect(about).toContain('id="our-partner"');
  });
});
