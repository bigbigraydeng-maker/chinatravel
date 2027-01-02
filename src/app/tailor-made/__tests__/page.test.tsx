/** @jest-environment jsdom */
import { render, screen } from '@testing-library/react';
import TailorMadePage, { generateMetadata } from '@/app/tailor-made/page';

// The enquiry form has its own behaviour and tests; this page only has to keep
// placing it under the anchor that ads and other pages link to.
jest.mock('@/components/TailorMadeForm', () => ({
  __esModule: true,
  default: () => <div data-testid="enquiry-form" />,
}));

describe('/tailor-made page', () => {
  it('keeps the enquiry form under #enquiry-form, and every in-page link points at an id that exists', () => {
    const { container } = render(<TailorMadePage />);
    expect(container.querySelector('#enquiry-form')).toContainElement(screen.getByTestId('enquiry-form'));
    const hashes = Array.from(container.querySelectorAll('a[href^="#"]')).map((a) => a.getAttribute('href')!);
    expect(hashes.length).toBeGreaterThanOrEqual(3);
    for (const hash of hashes) expect(container.querySelector(hash)).not.toBeNull();
  });

  it('states no price, multiple or percentage: the site publishes two conflicting private-tour figures', () => {
    const { container } = render(<TailorMadePage />);
    container.querySelectorAll('script:not([type="application/ld+json"])').forEach((s) => s.remove());
    // Tags become spaces, so the last word of one cell does not run into the next.
    const text = container.innerHTML.replace(/<[^>]+>/g, ' ');
    // FAQ answers are collapsed, so they are only seen here through the JSON-LD.
    expect(text).toContain('How much does a private China tour cost?');
    expect(text).not.toMatch(
      /\$\s?\d|NZD\s?\d|\d\s?NZD|\d\s?%|per\s?cent|\d(\.\d)?\s?(x|×|times)\b|\b(double|twice|triple|half)\b/i,
    );
  });

  it('names both private and tailor-made China tours in the title and the main heading', async () => {
    const metadata = await generateMetadata();
    render(<TailorMadePage />);
    for (const text of [String(metadata.title), screen.getByRole('heading', { level: 1 }).textContent ?? '']) {
      expect(text).toMatch(/private/i);
      expect(text).toMatch(/tailor-made china tours/i);
    }
  });
});
