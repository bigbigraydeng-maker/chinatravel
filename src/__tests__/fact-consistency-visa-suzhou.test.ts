/** @jest-environment node */
/**
 * WHY — live pages gave NZ travellers contradicting answers on passport validity, visa-free transit
 * and the size of the Humble Administrator's Garden. Sources: Chinese Embassy in NZ notice of
 * 2 Dec 2026 (passport must cover the stay), NIA (240 hours replaced 72/144), UNESCO (5.195 ha).
 * CTS's own six-month rule lives in the booking terms and must not be presented as China's rule.
 */
import fs from 'fs';
import path from 'path';
import { faqVisaRequirements } from '@/lib/data/faq-pages';

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === '__tests__' ? [] : sourceFiles(full);
    return /\.tsx?$/.test(entry.name) ? [full] : [];
  });
}

const files = sourceFiles(path.join(process.cwd(), 'src'));
const filesMatching = (pattern: RegExp) =>
  files.filter((f) => pattern.test(fs.readFileSync(f, 'utf8'))).map((f) => path.basename(f));

describe('facts that must agree across pages', () => {
  it('does not state six months as the border rule', () => {
    expect(filesMatching(/6\+ months (remaining|validity)|passport with (at least )?(6|six)|minimum 6 months|passport (must be )?valid for (\*\*)?at least six months|six months of passport validity/i)).toEqual([]);
    const documents = faqVisaRequirements.faqs.find((f) => f.question.startsWith('What documents'))!.answer;
    expect(documents).toMatch(/valid for your whole stay/);
  });

  it('counts the CTS six-month passport rule from the travel date everywhere', () => {
    // The booking terms said "date of return" while the traveller form and staff checks use departure.
    expect(filesMatching(/6 months(' validity)? from your return date|validity from the date of return/i)).toEqual([]);
    expect(filesMatching(/six months validity from the travel date \(the date of departure\)/)).toEqual(['TermsContent.tsx']);
    expect(filesMatching(/CTS tour bookings require 6 months(' validity)? from your travel date/).length).toBeGreaterThanOrEqual(12);
  });

  it('describes visa-free transit as 240 hours, naming the old limits only as replaced', () => {
    const mentions = files.flatMap((f) =>
      fs.readFileSync(f, 'utf8').split('\n').filter((line) => /\b(72|144)[- ]hour/.test(line)));
    expect(mentions.filter((line) => !/replaced the earlier 72-hour and 144-hour/.test(line))).toEqual([]);
    const transit = faqVisaRequirements.faqs.find((f) => f.question.includes('transit'))!.answer;
    expect(transit).toMatch(/240-hour/);
  });

  it("gives one size for the Humble Administrator's Garden", () => {
    const sizes = files.flatMap((f) =>
      Array.from(fs.readFileSync(f, 'utf8').matchAll(/Humble Administrator[^\n]*?(?:\n[^\n]*?){0,2}?(\d+(?:\.\d+)?) hectares/g), (m) => m[1]));
    expect(new Set(sizes)).toEqual(new Set(['5.2']));
  });
});
