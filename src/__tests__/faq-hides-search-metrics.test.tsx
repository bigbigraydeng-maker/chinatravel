/** @jest-environment node */
/**
 * WHY — the FAQ pages showed visitors our keyword research ("~320 searches/month") under every
 * question, and shipped it in the page source as client component props.
 */
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FAQPage, { generateStaticParams } from '@/app/faq/[slug]/page';
import FAQPageTemplate from '@/components/seo/FAQPageTemplate';
import * as faqData from '@/lib/data/faq-pages';

const pages = Object.values(faqData).filter(
  (v): v is faqData.FAQPage => typeof v === 'object' && v !== null && 'faqs' in v,
);

describe('FAQ pages keep keyword research private', () => {
  it('covers every routed FAQ page', async () => {
    const slugs = (await generateStaticParams()).map((p) => p.slug);
    expect(slugs).toHaveLength(6);
    expect(pages.map((p) => p.slug)).toEqual(expect.arrayContaining(slugs));
  });

  it.each(pages.map((p) => [p.slug, p] as const))('%s: not rendered, not passed to the client', (slug, page) => {
    const tree = FAQPage({ params: { slug } });
    const props = JSON.stringify(tree.props);
    expect(props).not.toMatch(/monthlySearches|searchIntent/);
    expect(props).toContain(JSON.stringify(page.faqs[0].question));

    // Even if a caller passes the full data, the template must not print it.
    const html = renderToStaticMarkup(<FAQPageTemplate page={page} />);
    expect(html).not.toContain('searches/month');
    expect((html.match(/<h3/g) ?? []).length).toBe(page.faqs.length);
  });
});
