import Image from 'next/image';
import Link from 'next/link';

/**
 * AsiaScape Holidays partner blocks (PM-approved "Partner" mockup, 2026-12-22/23).
 * Positioning: AsiaScape Holidays is CTS Tours' ground partner in China; CTS Tours handles
 * New Zealand advice, promotion and bookings. Keep wording to those two facts only.
 */

export const ASIASCAPE_PARTNER_PAGE = '/about#our-partner';
export const ASIASCAPE_PROFILE_PAGE = '/about/asian-escapes';

const CTS_LOGO = '/images/brand/cts-logo-640.webp';
const ASIASCAPE_LOGO = '/images/brand/asiascape-holidays-logo.png';

type LogoSize = 'sm' | 'md' | 'lg';

const CTS_SIZE: Record<LogoSize, string> = { sm: 'h-7', md: 'h-10', lg: 'h-12' };
const ASIA_SIZE: Record<LogoSize, string> = { sm: 'h-9', md: 'h-14', lg: 'h-16' };

export function PartnerLogoPair({
  size = 'md',
  captions = false,
  className = '',
}: {
  size?: LogoSize;
  captions?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="flex flex-col items-center gap-1.5">
        <Image src={CTS_LOGO} alt="CTS Tours" width={640} height={163} className={`${CTS_SIZE[size]} w-auto`} />
        {captions ? (
          <span className="text-[10px] font-semibold uppercase tracking-[.14em] text-ink-muted">New Zealand · bookings</span>
        ) : null}
      </div>
      <span className="h-10 w-px bg-warm-200" aria-hidden />
      <div className="flex flex-col items-center gap-1.5">
        <Image src={ASIASCAPE_LOGO} alt="AsiaScape Holidays" width={344} height={172} className={`${ASIA_SIZE[size]} w-auto`} />
        {captions ? (
          <span className="text-[10px] font-semibold uppercase tracking-[.14em] text-ink-muted">China · ground partner</span>
        ) : null}
      </div>
    </div>
  );
}

/** 1a — under the price bar on China tour pages. */
export function TourPartnerStrip() {
  return (
    <section
      id="tour-partner"
      aria-label="Our China ground partner"
      className="container mx-auto px-4 pb-6"
    >
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-warm-200 bg-white px-5 py-5 sm:flex-row sm:justify-center sm:gap-10">
        <PartnerLogoPair size="md" captions />
        <Link href={ASIASCAPE_PARTNER_PAGE} className="font-semibold text-primary hover:underline">
          About our partnership <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}

/** 1b — one line under the "What's Included" heading. */
export function InclusionsPartnerNote() {
  return (
    <p className="-mt-4 mb-8 flex items-center gap-3 text-base text-gray-700">
      <Image
        src={ASIASCAPE_LOGO}
        alt="AsiaScape Holidays"
        width={344}
        height={172}
        className="h-10 w-auto shrink-0"
      />
      <span>Guides, drivers and ground arrangements in China by our partner AsiaScape Holidays.</span>
    </p>
  );
}

/** 4 — China Tours hub. No outbound links: this page receives ad traffic. */
export function ChinaPartnershipSection() {
  return (
    <section aria-labelledby="china-partnership-heading" className="border-y border-warm-200 bg-warm-50/60">
      <div className="container mx-auto px-4 py-10">
        <div className="mx-auto max-w-4xl rounded-2xl border border-warm-200 bg-white px-6 py-8 text-center">
          <h2 id="china-partnership-heading" className="font-serif text-2xl font-bold text-gray-900 md:text-3xl">
            Our China travel partnership
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto_1fr] md:gap-6">
            <div className="flex flex-col items-center">
              <Image src={CTS_LOGO} alt="CTS Tours" width={640} height={163} className="h-12 w-auto" />
              <p className="mt-4 font-semibold text-gray-900">In New Zealand</p>
              <p className="mt-2 text-sm text-gray-700">Advice and bookings from our Auckland office.</p>
            </div>
            <div className="hidden w-px bg-warm-200 md:block" aria-hidden />
            <div className="flex flex-col items-center">
              <Image src={ASIASCAPE_LOGO} alt="AsiaScape Holidays" width={344} height={172} className="h-16 w-auto" />
              <p className="mt-4 font-semibold text-gray-900">In China · our partner</p>
              <p className="mt-2 text-sm text-gray-700">Guides, transfers and sightseeing on the ground.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
