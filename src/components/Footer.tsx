import Image from 'next/image';
import Link from 'next/link';
import NewsletterSubscribeForm from '@/components/newsletter/NewsletterSubscribeForm';
import { GOOGLE_RATING } from '@/lib/data/google-rating';

const Footer = () => {
  return (
    <footer className="bg-[#F3EDE3] text-ink py-10 md:pt-14 md:pb-8 [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-primary">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="lg:grid lg:grid-cols-[1fr_2.4fr] lg:gap-12">
          {/* Brand and travel resources */}
          <div className="mb-10 lg:mb-0">
            <div className="mb-3">
              <div className="flex items-center gap-4">
                <Image src="/images/brand/cts-logo-640.webp" alt="CTS Tours" width={640} height={163} className="h-10 md:h-12 w-auto" />
                <span className="h-10 w-px bg-[#D9CFC0]" aria-hidden />
                <Image src="/images/brand/asiascape-holidays-logo.png" alt="AsiaScape Holidays" width={344} height={172} className="h-12 md:h-14 w-auto" />
              </div>
            </div>
            <p className="text-ink-muted text-sm mb-2">China Travel Specialists for New Zealanders</p>
            <p className="text-ink-muted text-xs mb-4">Backed by CTS | China partner: AsiaScape Holidays</p>
            <p className="text-ink-muted text-xs mb-2 uppercase tracking-wide">Follow us</p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/CTSTOURS/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CTS Tours on Facebook"
                className="w-11 h-11 border border-[#D9CFC0] hover:bg-primary hover:text-white rounded-full flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/chinatravelservices/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CTS Tours on Instagram"
                className="w-11 h-11 border border-[#D9CFC0] hover:bg-primary hover:text-white rounded-full flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Explore, planning resources and contact */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1fr_1.15fr_1.45fr] md:gap-8">
          {/* Tours column */}
          <div>
            <h3 className="font-serif text-lg leading-6 font-medium text-ink mb-5">Explore</h3>
            <ul className="space-y-3 text-sm/6">
              <li><Link href="/tours" className="text-ink-muted hover:text-primary transition-colors">All Tours</Link></li>
              <li><Link href="/china-tours" className="text-ink-muted hover:text-primary transition-colors font-medium">China Tours Hub</Link></li>
              <li><Link href="/tours/china/signature" className="text-ink-muted hover:text-primary transition-colors">China Signature</Link></li>
              <li><Link href="/tours/china/discovery" className="text-ink-muted hover:text-primary transition-colors">China Discovery</Link></li>
              <li><Link href="/tours/china/stopover" className="text-ink-muted hover:text-primary transition-colors">China Stopover</Link></li>
              <li><Link href="/tailor-made" className="text-ink-muted hover:text-primary transition-colors">Tailor Made</Link></li>
            </ul>
          </div>

          {/* Guides column */}
          <div>
            <h3 className="font-serif text-lg leading-6 font-medium text-ink mb-5">Travel with confidence</h3>
            <ul className="space-y-3 text-sm/6">
              <li><Link href="/best-time-to-visit-china" className="text-ink-muted hover:text-primary transition-colors">Best Time to Visit</Link></li>
              <li><Link href="/faq" className="text-ink-muted hover:text-primary transition-colors font-medium">FAQ</Link></li>
              <li><Link href="/china-visa-guide-for-new-zealanders" className="text-ink-muted hover:text-primary transition-colors">China entry (NZ)</Link></li>
              <li><Link href="/china-tours-from-new-zealand" className="text-ink-muted hover:text-primary transition-colors">Tours from NZ</Link></li>
              <li><Link href="/small-group-china-tours" className="text-ink-muted hover:text-primary transition-colors">Small-Group Tours</Link></li>
              <li><Link href="/china-travel-specialists-nz" className="text-ink-muted hover:text-primary transition-colors">China Specialists NZ</Link></li>
              <li><Link href="/about" className="text-ink-muted hover:text-primary transition-colors">About CTS</Link></li>
              <li><Link href="/contact" className="text-ink-muted hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/terms-and-conditions" className="text-ink hover:text-primary transition-colors font-medium">Terms & Conditions</Link></li>
              <li><Link href="/privacy-policy" className="text-ink hover:text-primary transition-colors font-medium">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact column */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-serif text-lg leading-6 font-medium text-ink mb-5">Let’s talk China</h3>
            <div className="space-y-4 text-ink-muted text-sm/6">
              <a href="mailto:info@ctstours.co.nz" className="flex items-center gap-2 hover:text-primary transition-colors">
                <svg className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                info@ctstours.co.nz
              </a>
              <a href="tel:0800287888" className="flex items-center gap-2 hover:text-primary transition-colors">
                <svg className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                0800 CTS 888
              </a>
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                175 Queen St, Auckland
              </p>
            </div>

            {/* Newsletter — relocated into the Contact column to remove the empty full-width strip */}
            <div className="mt-6">
              <NewsletterSubscribeForm variant="footer" theme="light" />
            </div>
          </div>
          </div>
        </div>

        {/* Trust & safety strip — Payment Protected + Ratings + SafeTravel NZ */}
        <div className="border-t border-[#D9CFC0] mt-8 md:mt-10 pt-6 md:pt-8">
          <div className="grid gap-6 md:grid-cols-3 md:gap-8 mb-6 md:mb-8">
            {/* Payment Protected */}
            <div>
              <p className="text-ink text-xs md:text-sm font-semibold uppercase tracking-wide mb-2">
                Your Payment is Protected
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center justify-center h-7 px-2.5 rounded bg-white text-[10px] font-bold text-[#1a1f71]">VISA</span>
                <span className="inline-flex items-center justify-center h-7 px-2.5 rounded bg-white text-[10px] font-bold text-[#eb001b]">MC</span>
                <span className="inline-flex items-center justify-center h-7 px-2.5 rounded bg-white text-[10px] font-bold text-[#006fcf]">AMEX</span>
                <span className="text-ink-muted text-xs ml-1">·</span>
                <span className="text-ink-muted text-xs">TAANZ-bonded</span>
              </div>
              <p className="text-ink-muted text-xs mt-2 leading-relaxed">
                All card payments processed via PCI-DSS compliant gateways. Client funds held in a TAANZ-bonded trust account.
              </p>
            </div>

            {/*
              Third-party ratings — 只登**核实过**的分数。
              这里原本写死 Google 4.9 / TripAdvisor 4.8 / Facebook 4.9，并自带
              注释 "placeholder — replace with verified scores when available"，
              但三个数字从未被替换过。实查 Google 商家页是 4.4（见
              lib/data/google-rating.ts）。TripAdvisor 与 Facebook 目前拿不到
              可核实的数据，**宁可不显示，也不留一个编出来的分数** ——
              拿到真实数据后照 Google 这块的写法加回来即可。
            */}
            <div>
              <p className="text-ink text-xs md:text-sm font-semibold uppercase tracking-wide mb-2">
                Rated by real travellers
              </p>
              <div className="flex items-center gap-4 text-xs md:text-sm">
                <div>
                  <div className="text-[#956B26]" aria-hidden>
                    {'★'.repeat(Math.round(GOOGLE_RATING.value))}
                    <span className="text-[#918779]">{'★'.repeat(5 - Math.round(GOOGLE_RATING.value))}</span>
                  </div>
                  <a
                    href={GOOGLE_RATING.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-muted hover:text-primary underline-offset-2 hover:underline"
                  >
                    Google {GOOGLE_RATING.value} · {GOOGLE_RATING.count} reviews
                  </a>
                </div>
              </div>
              <p className="text-ink-muted text-xs mt-2 leading-relaxed">
                Verified Google reviews from CTS travellers. Tap the score to read them on Google.
              </p>
              <p className="text-ink-muted text-xs mt-1 leading-relaxed">
                Latest 4★+ review: {GOOGLE_RATING.latestGoodReviewAgo} (checked {GOOGLE_RATING.verifiedOnLabel})
              </p>
            </div>

            {/* Travel Aware — NZ MFAT SafeTravel */}
            <div>
              <p className="text-ink text-xs md:text-sm font-semibold uppercase tracking-wide mb-2 flex items-center gap-2">
                <svg className="w-4 h-4 text-ink-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Travel Aware — Staying Safe Abroad
              </p>
              <p className="text-ink-muted text-xs leading-relaxed">
                The New Zealand SafeTravel website has up-to-date advice from the Ministry of Foreign Affairs and Trade
                on staying safe and healthy abroad — including security, local laws, passport and visa information.{' '}
                <a
                  href="https://www.safetravel.govt.nz/china"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline hover:text-primary"
                >
                  Check safetravel.govt.nz
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-[#D9CFC0] pt-8 text-ink-muted text-xs md:flex md:items-center md:justify-between md:text-sm">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-center md:order-2 md:justify-end">
            <Link
              href="/terms-and-conditions"
              className="font-medium text-ink hover:text-primary transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <span className="text-[#918779]" aria-hidden>
              ·
            </span>
            <span className="text-ink-muted">
              Part of China Travel Service Group
            </span>
          </div>
          <p className="mt-6 text-center md:order-1 md:mt-0 md:text-left">
            &copy; {new Date().getFullYear()} CTS Tours. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
