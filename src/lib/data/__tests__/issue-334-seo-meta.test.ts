import { faqVisaRequirements } from '@/lib/data/faq-pages';
import { getGuideBySlug } from '@/lib/data/guides';
import { getBlogPostBySlug } from '@/lib/data/blogs';
import { chinaVisaGuideMeta } from '@/lib/data/seo-pages';

const META_DESC_MAX = 165;

describe('Issue #334 — high-impression page SEO metadata', () => {
  it('faq visa-requirements meta must not reference stale year 2025', () => {
    expect(faqVisaRequirements.metaDescription).not.toMatch(/\bin 2025\b/i);
    expect(faqVisaRequirements.faqs[0].question).not.toMatch(/\bin 2025\b/i);
    expect(faqVisaRequirements.metaDescription).toMatch(/31 Dec 2028/);
  });

  it('keeps meta descriptions in a reasonable SERP length band', () => {
    const suzhouGuide = getGuideBySlug('suzhou-travel-guide');
    const suzhouBlog = getBlogPostBySlug('suzhou-gardens-guide-nz');
    const lizibaBlog = getBlogPostBySlug('liziba-station-chongqing-guide');

    expect(suzhouGuide?.metaDescription.length).toBeGreaterThanOrEqual(120);
    expect(suzhouBlog?.excerpt.length).toBeGreaterThanOrEqual(120);
    expect(lizibaBlog?.excerpt.length).toBeGreaterThanOrEqual(120);

    for (const desc of [
      faqVisaRequirements.metaDescription,
      suzhouGuide?.metaDescription,
      suzhouBlog?.excerpt,
      lizibaBlog?.excerpt,
      chinaVisaGuideMeta.description,
    ]) {
      expect(desc!.length).toBeLessThanOrEqual(META_DESC_MAX);
    }
  });

  it('titles signal NZ-practical intent for CTR (no urgency countdown copy)', () => {
    const urgency = /last chance|book before|only \d+ (days|weeks)|window closes/i;
    const titles = [
      faqVisaRequirements.title,
      getGuideBySlug('suzhou-travel-guide')!.metaTitle,
      getBlogPostBySlug('suzhou-gardens-guide-nz')!.title,
      getBlogPostBySlug('liziba-station-chongqing-guide')!.title,
      chinaVisaGuideMeta.title,
    ];
    for (const t of titles) {
      expect(t).not.toMatch(urgency);
    }
    expect(chinaVisaGuideMeta.title).toMatch(/New Zealanders/i);
  });
});