import type { Tour } from '@/lib/data/tours';

/** Resolve tour facts embedded in editorial and metadata copy from current records. */
export function resolvePublishedTourCopyTokens(text: string, tours: readonly Tour[]): string {
  return text.replace(/(\bfrom )?\[\[TOUR_(PRICE|NAME|DURATION):(signature|discovery|stopover):([a-z0-9-]+)\]\]/g,
    (_match, lead: string | undefined, field: 'PRICE' | 'NAME' | 'DURATION', tier: Tour['tier'], slug: string) => {
      const tour = tours.find((item) => item.destination === 'china' && item.tier === tier && item.slug === slug);
      const before = lead ?? '';
      if (field === 'PRICE') {
        if (!tour) return 'ask CTS for current pricing';
        const price = tour.price.replace(/^From/i, 'from');
        // Prices may already start with "From": copy that says "from [[price]]" must not print it twice.
        return price.startsWith('from') ? price : `${before}${price}`;
      }
      if (field === 'NAME') return `${before}${tour?.name ?? 'the current tour'}`;
      return `${before}${tour?.duration ?? 'the current duration shown on the tour page'}`;
    });
}
