import fs from 'fs';
import path from 'path';
import { getGuideBySlug } from '@/lib/data/guides';
import { getBlogPostBySlug } from '@/lib/data/blogs';
import { faqVisaRequirements } from '@/lib/data/faq-pages';
import { suzhouToursMeta, chinaVisaGuideMeta } from '@/lib/data/seo-pages';

const URGENCY = /last chance|book before|only \d+ (days|weeks)|window closes|只剩/i;

const HUBS = [
  '/suzhou-travel-guide',
  '/suzhou-tours',
  '/china-visa-guide-for-new-zealanders',
] as const;

function readRepoFile(rel: string): string {
  return fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
}

describe('Issue #337 — NZ commercial-intent body & internal links', () => {
  it('avoids urgency countdown copy in touched content blobs', () => {
    const blobs = [
      getGuideBySlug('suzhou-travel-guide')!.introText.join(' '),
      getGuideBySlug('suzhou-travel-guide')!.sections.map((s) => s.content.join(' ')).join(' '),
      getGuideBySlug('suzhou-travel-guide')!.faqs.map((f) => f.answer).join(' '),
      suzhouToursMeta.introText,
      suzhouToursMeta.faqs.map((f) => f.answer).join(' '),
      chinaVisaGuideMeta.faqs.slice(-1)[0]!.answer,
      getBlogPostBySlug('suzhou-gardens-guide-nz')!.content,
      faqVisaRequirements.faqs.slice(-2)[0]!.answer,
    ];
    for (const text of blobs) {
      expect(text).not.toMatch(URGENCY);
    }
  });

  it('adds NZ planning sections on the Suzhou travel guide', () => {
    const guide = getGuideBySlug('suzhou-travel-guide')!;
    expect(guide.sections.some((s) => s.id === 'planning-from-nz')).toBe(true);
    expect(guide.sections.some((s) => s.id === 'nz-entry-suzhou')).toBe(true);
    expect(guide.introText.join(' ')).toMatch(/New Zealand travellers/i);
  });

  it('clusters blog & FAQ answers toward core hubs', () => {
    const blog = getBlogPostBySlug('suzhou-gardens-guide-nz')!.content;
    for (const hub of HUBS) {
      expect(blog).toContain(hub);
    }

    const jiangnanFaq = faqVisaRequirements.faqs.find((f) =>
      f.question.includes('Shanghai, Suzhou & Hangzhou')
    );
    expect(jiangnanFaq).toBeDefined();
    for (const hub of HUBS) {
      expect(jiangnanFaq!.answer).toContain(hub);
    }
  });

  it('suzhou-tours page wires NZ prose hubs in source', () => {
    const page = readRepoFile('src/app/suzhou-tours/page.tsx');
    expect(page).toContain('suzhouNzProse');
    for (const hub of HUBS) {
      expect(page).toContain(hub);
    }
  });

  it('visa guide page links Jiangnan hubs in body (not meta)', () => {
    const page = readRepoFile('src/app/china-visa-guide-for-new-zealanders/page.tsx');
    expect(page).toMatch(/China tours from Auckland/);
    expect(page).toContain('/suzhou-tours');
    expect(page).toContain('/suzhou-travel-guide');
    // PR #335 may touch meta — we only assert we did not edit generateMetadata block fields here
    expect(page).toMatch(/chinaVisaGuideMeta\.title/);
  });
});