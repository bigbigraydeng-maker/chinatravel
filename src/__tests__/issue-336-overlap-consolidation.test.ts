/** @jest-environment node */
/**
 * WHY — several CTS pages competed for the same searches (Issue #336). The duplicate Suzhou garden
 * post now 301s to the surviving guide, and the visa blog post names the visa guide as its canonical.
 * These tests fail if a retired URL is linked or listed again, or if a redirect lands on another one.
 */
import fs from 'fs';
import path from 'path';
import { generateMetadata } from '@/app/blog/[slug]/page';
import { generateMetadata as faqMetadata } from '@/app/faq/[slug]/page';
import sitemap from '@/app/sitemap';
import { getAllBlogPosts, getBlogPostBySlug } from '@/lib/data/blogs';
import { faqVisaRequirements } from '@/lib/data/faq-pages';

const OLD = '/blog/suzhou-gardens-classical-beauty';
const KEPT = '/blog/suzhou-gardens-guide-nz';
const VISA_POST = '/blog/china-visa-free-nz-2026';
const VISA_HUB = '/china-visa-guide-for-new-zealanders';

type Redirect = { source: string; destination: string; statusCode?: number };

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === '__tests__' ? [] : sourceFiles(full);
    return /\.(tsx?|json)$/.test(entry.name) ? [full] : [];
  });
}

describe('Suzhou garden posts', () => {
  it('301s the retired post straight to a live post, with no second hop', async () => {
    const redirects: Redirect[] = await require('../../next.config.js').redirects();
    const rule = redirects.find((r) => r.source === OLD);
    expect(rule).toMatchObject({ destination: KEPT, statusCode: 301 });
    expect(redirects.some((r) => r.source === KEPT)).toBe(false);
    expect(getBlogPostBySlug('suzhou-gardens-guide-nz')).toBeDefined();
  });

  it('has no post and no in-site link left at the retired address', () => {
    expect(getAllBlogPosts().some((p) => `/blog/${p.slug}` === OLD)).toBe(false);
    const linking = sourceFiles(path.join(process.cwd(), 'src')).filter((f) =>
      fs.readFileSync(f, 'utf8').includes('suzhou-gardens-classical-beauty'));
    expect(linking).toEqual([]);
  });

  it('keeps what only the retired post covered', () => {
    expect(getBlogPostBySlug('suzhou-gardens-guide-nz')!.content).toMatch(/## The Lingering Garden/);
  });
});

describe('visa pages', () => {
  it('points the blog post at the visa guide', async () => {
    const meta = await generateMetadata({ params: { slug: 'china-visa-free-nz-2026' } });
    expect(String(meta.alternates?.canonical)).toMatch(new RegExp(`${VISA_HUB}$`));
  });

  it('leaves other posts and the visa FAQ self-canonical', async () => {
    const post = await generateMetadata({ params: { slug: 'suzhou-gardens-guide-nz' } });
    expect(String(post.alternates?.canonical)).toMatch(new RegExp(`${KEPT}$`));
    const faq = await faqMetadata({ params: { slug: 'visa-requirements' } });
    expect(String(faq.alternates?.canonical)).toMatch(/\/faq\/visa-requirements$/);
  });

  it('sends the head question of the FAQ on to the visa guide', () => {
    expect(faqVisaRequirements.faqs[0].answer).toContain(`href="${VISA_HUB}"`);
  });
});

it('lists only the pages meant to rank in the sitemap', async () => {
  const paths = (await sitemap()).map((e) => new URL(e.url).pathname);
  expect(paths).not.toContain(OLD);
  expect(paths).not.toContain(VISA_POST);
  expect(paths).toEqual(expect.arrayContaining([KEPT, VISA_HUB, '/faq/visa-requirements', '/suzhou-travel-guide']));
});
