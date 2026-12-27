/**
 * Newsletter signup source — which form a subscriber used and which channel brought them to the site.
 *
 * Pure and server-safe. The subscribe route turns what the browser sent into three small facts on the
 * Mailchimp member: the SOURCE field (the form), one tag (the channel) and one note (pages + campaign).
 * Everything the browser sends is untrusted: the form and the channel always come from the fixed lists
 * below, so odd input can never create a new tag, and a missing source never stops a signup.
 */
import { sanitizeAttribution, sanitizeFbclid, sanitizeGclid, type Attribution } from './attribution';

export const NEWSLETTER_FORMS = ['popup', 'footer', 'blog', 'subscribe_page'] as const;
export type NewsletterForm = (typeof NEWSLETTER_FORMS)[number];

export type NewsletterChannel =
  | 'google_ads'
  | 'google_search'
  | 'facebook_ads'
  | 'facebook'
  | 'youtube'
  | 'email'
  | 'ai_assistant'
  | 'other_search'
  | 'other_campaign'
  | 'other_site'
  | 'direct';

export interface NewsletterSource {
  /** Mailchimp SOURCE merge field (25 characters at most) */
  source: string;
  /** Mailchimp tag */
  tag: string;
  /** Mailchimp member note */
  note: string;
}

const PAID = /^(cpc|ppc|paid|paid[_-]?social|paid[_-]?search|paid[_-]?video|display|ads?)$/;

/** True for `domain` itself and its subdomains, so "notgoogle.com" is not Google. */
function onDomain(host: string, domain: string): boolean {
  return host === domain || host.endsWith(`.${domain}`);
}

function channelFromUtm(source: string, medium: string): NewsletterChannel {
  const paid = PAID.test(medium);
  if (medium === 'email' || /newsletter|mailchimp/.test(source)) return 'email';
  if (/youtube/.test(source)) return paid ? 'google_ads' : 'youtube';
  if (/^(facebook|fb|meta|instagram|ig)$/.test(source)) return paid ? 'facebook_ads' : 'facebook';
  if (/^google$/.test(source)) return paid ? 'google_ads' : 'google_search';
  if (/chatgpt|openai|perplexity|gemini|claude|copilot/.test(source)) return 'ai_assistant';
  return 'other_campaign';
}

function channelFromReferrer(host: string): NewsletterChannel {
  if (!host) return 'direct';
  if (['chatgpt.com', 'openai.com', 'perplexity.ai', 'gemini.google.com', 'claude.ai', 'copilot.microsoft.com'].some((d) => onDomain(host, d))) {
    return 'ai_assistant';
  }
  if (onDomain(host, 'mail.google.com') || host === 'com.google.android.gm') return 'email';
  if (host === 'com.google.android.googlequicksearchbox') return 'google_search';
  if (/(^|\.)google\.[a-z.]{2,6}$/.test(host)) return 'google_search';
  if (['facebook.com', 'instagram.com', 'fb.com'].some((d) => onDomain(host, d))) return 'facebook';
  if (onDomain(host, 'youtube.com')) return 'youtube';
  if (['bing.com', 'duckduckgo.com', 'ecosia.org'].some((d) => onDomain(host, d)) || /(^|\.)search\.yahoo\.com$/.test(host)) {
    return 'other_search';
  }
  return 'other_site';
}

/**
 * `utm_source=site` is our own banners and home page links (first-touch storage keeps it when the visitor
 * arrived without a campaign), so it says nothing about where the visitor came from: use the referrer.
 */
function channelOf(a: Attribution | null, gclid: string | null, fbclid: string | null): NewsletterChannel {
  const utmSource = (a?.utm_source ?? '').toLowerCase();
  if (gclid) return 'google_ads';
  if (utmSource && utmSource !== 'site') return channelFromUtm(utmSource, (a?.utm_medium ?? '').toLowerCase());
  // Facebook adds fbclid to every outgoing link, paid or not, so on its own it does not prove an ad.
  if (fbclid) return 'facebook';
  return channelFromReferrer((a?.referrer_host ?? '').toLowerCase());
}

/** Accepts anything the browser sent. Null when the form is unknown (an old cached page): record nothing. */
export function resolveNewsletterSource(form: unknown, attribution: unknown, clickIds: unknown): NewsletterSource | null {
  const known = NEWSLETTER_FORMS.find((f) => f === form);
  if (!known) return null;
  const a = sanitizeAttribution(attribution);
  const ids = (clickIds && typeof clickIds === 'object' ? clickIds : {}) as Record<string, unknown>;
  const channel = channelOf(a, sanitizeGclid(ids.gclid), sanitizeFbclid(ids.fbclid));
  const campaign = [a?.utm_source, a?.utm_medium, a?.utm_campaign].filter(Boolean).join(' / ');
  const note = [
    `Website signup via ${known} form`,
    `Channel: ${channel}`,
    `First page: ${a?.first_landing_path || 'unknown'}`,
    `Signed up on: ${a?.submit_path || 'unknown'}`,
    campaign ? `Campaign: ${campaign}` : '',
    a?.referrer_host ? `Referrer: ${a.referrer_host}` : '',
  ].filter(Boolean).join('\n');
  return { source: `web_${known}`, tag: `web_via_${channel}`, note };
}
