/**
 * WHY — the owner asked where website newsletter signups come from and nothing recorded it. The channel must
 * be right (an ad is not called organic, our own banners are not called a campaign) and must come from a fixed
 * list, because the browser's input becomes a tag in the client's mailing list.
 */
import { NEWSLETTER_FORMS, resolveNewsletterSource } from '@/lib/analytics/newsletter-source';

const page = { first_landing_path: '/', submit_path: '/china-tours', referrer_host: '', viewed_tour_paths: [] };
const tag = (extra: object, ids: object = {}) => resolveNewsletterSource('popup', { ...page, ...extra }, ids)?.tag;

describe('resolveNewsletterSource', () => {
  it.each([
    [{}, {}, 'direct'],
    [{ referrer_host: 'www.google.co.nz' }, {}, 'google_search'],
    [{ referrer_host: 'www.google.com' }, { gclid: 'abc-1' }, 'google_ads'],
    [{ utm_source: 'google', utm_medium: 'cpc' }, {}, 'google_ads'],
    [{ utm_source: 'facebook', utm_medium: 'paid_social' }, { fbclid: 'x1' }, 'facebook_ads'],
    [{ utm_source: 'facebook', utm_medium: 'organic_social' }, {}, 'facebook'],
    [{ referrer_host: 'm.facebook.com' }, {}, 'facebook'],
    [{}, { fbclid: 'x1' }, 'facebook'],
    [{ utm_source: 'mailchimp', utm_medium: 'email' }, {}, 'email'],
    [{ utm_source: 'newsletter', utm_medium: 'email' }, {}, 'email'],
    [{ referrer_host: 'mail.google.com' }, {}, 'email'],
    [{ referrer_host: 'com.google.android.googlequicksearchbox' }, {}, 'google_search'],
    [{ referrer_host: 'com.google.android.gm' }, {}, 'email'],
    [{ referrer_host: 'www.youtube.com' }, {}, 'youtube'],
    [{ utm_source: 'chatgpt.com' }, {}, 'ai_assistant'],
    [{ referrer_host: 'gemini.google.com' }, {}, 'ai_assistant'],
    [{ referrer_host: 'www.bing.com' }, {}, 'other_search'],
    [{ utm_source: 'farmlands' }, {}, 'other_campaign'],
    [{ referrer_host: 'notgoogle.com' }, {}, 'other_site'],
    [{ referrer_host: 'google.com.evil.example' }, {}, 'other_site'],
  ])('%j %j -> %s', (extra, ids, expected) => {
    expect(tag(extra, ids)).toBe(`web_via_${expected}`);
  });

  it('our own banner link (utm_source=site) does not hide where the visitor really came from', () => {
    expect(tag({ utm_source: 'site', utm_medium: 'strip', referrer_host: 'www.google.com' })).toBe('web_via_google_search');
  });

  it('keeps the SOURCE value inside the 25 characters of the Mailchimp field', () => {
    for (const f of NEWSLETTER_FORMS) expect(resolveNewsletterSource(f, page, {})!.source.length).toBeLessThanOrEqual(25);
  });

  it('writes pages and campaign into the note', () => {
    const { note } = resolveNewsletterSource('blog', { ...page, utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'dec' }, {})!;
    expect(note).toContain('First page: /\n');
    expect(note).toContain('Signed up on: /china-tours');
    expect(note).toContain('Campaign: google / cpc / dec');
  });

  it('records nothing for an unknown form, and survives junk', () => {
    expect(resolveNewsletterSource('evil tag', page, {})).toBeNull();
    expect(resolveNewsletterSource(undefined, undefined, undefined)).toBeNull();
    expect(resolveNewsletterSource('footer', 'junk', 5)?.tag).toBe('web_via_direct');
    expect(tag({ utm_source: '<b>x</b>\n1' })).toBe('web_via_other_campaign');
  });
});
