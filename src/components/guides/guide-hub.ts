import type { DestinationGuide } from '@/lib/data/guides';

/** The few guide fields the hub shows. Passing whole guides put every article's text in the page payload. */
export type GuideSummary = Pick<
  DestinationGuide,
  'id' | 'slug' | 'destinationName' | 'heroSubtitle' | 'heroImage' | 'heroImageClassName'
>;

export function toGuideSummary({
  id,
  slug,
  destinationName,
  heroSubtitle,
  heroImage,
  heroImageClassName,
}: DestinationGuide): GuideSummary {
  return { id, slug, destinationName, heroSubtitle, heroImage, heroImageClassName };
}

export function trackGuideHub(eventName: string, params: Record<string, string | number>) {
  if (typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', eventName, params);
}
