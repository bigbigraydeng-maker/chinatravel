import { Metadata } from 'next';
import { buildCtsPageMetadata } from '@/lib/seo-metadata';
import SectionTitle from '@/components/SectionTitle';
import FAQSection from '@/components/FAQSection';
import CTASection from '@/components/CTASection';
import SchemaMarkup from '@/components/SchemaMarkup';
import RelatedGuides from '@/components/seo/RelatedGuides';
import HeroWithLeadForm from '@/components/seo/HeroWithLeadForm';
import VisaGuideOctoberCampaignCtas from '@/components/seo/VisaGuideOctoberCampaignCtas';
import VisaCheckerWidget from '@/components/seo/VisaCheckerWidget';
import { Icon } from '@/components/ui/Icon';
import { generateArticleSchema, generateBreadcrumbListSchema } from '@/lib/schema-seo';
import { chinaVisaGuideMeta } from '@/lib/data/seo-pages';

/** The departures block reads the tour data; refresh hourly so a departure that has left drops out without a redeploy. */
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return buildCtsPageMetadata({
    title: chinaVisaGuideMeta.title,
    description: chinaVisaGuideMeta.description,
    path: '/china-visa-guide-for-new-zealanders',
    ogImagePath: 'https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/forbidden-city-aerial.jpg',
    ogImageAlt: 'China visa-free entry for New Zealand passport holders — requirements and documents',
    keywords: ['China visa free New Zealand', 'China visa free NZ', 'NZ passport China entry', 'China visa requirements', '30 day visa free China', 'China travel documents', 'china visa free entry nz', 'do NZ passport holders need a visa for China'],
    ogType: 'article',
  });
}

export default function ChinaVisaGuidePage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Guides', url: '/china-tours' },
    { name: 'NZ entry guide', url: '/china-visa-guide-for-new-zealanders' }
  ];

  const schemas = [
    generateArticleSchema(
      chinaVisaGuideMeta.title,
      chinaVisaGuideMeta.description,
      '/china-visa-guide-for-new-zealanders'
    ),
    generateBreadcrumbListSchema(breadcrumbs)
  ];

  const relatedGuides = [
    {
      title: 'Best Time to Visit China',
      slug: 'best-time-to-visit-china',
      description: 'Month-by-month guide for planning your trip'
    },
    {
      title: 'All China Tours',
      slug: 'china-tours',
      description: 'Browse our complete Signature, Discovery, and Stopover collections'
    },
    {
      title: 'China Visa: Border Documents & Common Mistakes',
      slug: 'blog/china-visa-free-nz-2026',
      description: 'A deeper walkthrough of exactly what to carry at the border and the mistakes that catch New Zealanders out, by our China travel specialist'
    }
  ];

  return (
    <>
      <SchemaMarkup data={schemas} />

      {/* Breadcrumb */}
      <nav className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-600">
            {breadcrumbs.map((crumb, idx) => (
              <li key={idx} className="flex items-center gap-2">
                {idx > 0 && <span className="text-gray-400">/</span>}
                <a href={crumb.url} className="hover:text-primary transition-colors">
                  {crumb.name}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      {/* Hero — LP-style with inline lead form. Matches /china-tours hero
          visually so visa-intent ad clicks land on a familiar specialist
          consultation surface (parity with competitor visa-LP path) instead
          of a pure SEO content page. */}
      <HeroWithLeadForm
        title={chinaVisaGuideMeta.h1}
        subtitle={chinaVisaGuideMeta.heroSubtitle}
        posterImage="https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/forbidden-city-aerial.jpg"
        sectionId="visa-guide-hero"
        bullets={[
          'Visa-free for NZ passports · 30-day stays · until 31 Dec 2028',
          'No embassy queues · no application forms · just your passport',
          'Talk to an Auckland-based specialist before you fly',
        ]}
        gtmSubmitEventName="china_visa_guide_submit"
        gtmFormType="china_visa_guide"
        leadConversionSource="china_visa_guide"
        messageSourceLabel="Form: /china-visa-guide-for-new-zealanders hero"
      />

      {/* Interactive Visa Checker */}
      <VisaCheckerWidget />

      {/* Main Content */}
      <article className="bg-white">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-12">
              {/* Introduction */}
              <section>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                  Overview
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {chinaVisaGuideMeta.introText}
                </p>
              </section>

              {/* Visa-Free Entry Requirements */}
              <section>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-2">
                  <Icon name="check-circle" className="w-7 h-7 text-green-600" />
                  <span>Visa-Free Entry: What You Need</span>
                </h2>
                <div className="bg-green-50 border-l-4 border-green-600 p-8 rounded-r-lg mb-8">
                  <p className="text-lg text-green-900 font-semibold mb-3 flex items-center gap-2">
                    <Icon name="sparkles" className="w-5 h-5 text-green-700 flex-shrink-0" />
                    <span>Good news: You don&apos;t need a visa application!</span>
                  </p>
                  <p className="text-green-900">
                    Simply show these documents at immigration when you arrive in China. No forms, no processing fees, no waiting time.
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Icon name="file-text" className="w-6 h-6 text-primary" />
                      <span>Required at Immigration</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        {
                          step: 1,
                          item: 'Valid Passport',
                          detail: 'New Zealand ordinary passport valid for your whole stay. China sets no 6-month minimum for visa-free entry, but CTS tour bookings require 6 months from your travel date.',
                          required: true
                        },
                        {
                          step: 2,
                          item: 'Return Flight Booking',
                          detail: 'Proof of onward/return flight. Must be dated within 30 days of entry.',
                          required: true
                        },
                        {
                          step: 3,
                          item: 'Proof of Accommodation',
                          detail: 'Hotel booking, CTS tour itinerary, Airbnb reservation, or invitation letter showing you have a place to stay.',
                          required: true
                        },
                        {
                          step: 4,
                          item: 'Sufficient Funds',
                          detail: 'Be prepared to show you can support yourself (credit cards, cash). Officials may ask informally but usually don\'t require bank statements for visa-free entry.',
                          required: false
                        }
                      ].map((doc) => (
                        <div key={doc.step} className="flex gap-4">
                          <div className="flex-shrink-0">
                            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-white font-bold">
                              {doc.step}
                            </div>
                          </div>
                          <div className="flex-grow">
                            <h4 className="font-bold text-gray-900">
                              {doc.item}
                              {doc.required && <span className="text-red-600 ml-2">*</span>}
                            </h4>
                            <p className="text-sm text-gray-700">{doc.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-4">* = Essential</p>
                  </div>
                </div>
              </section>

              {/* Before You Travel */}
              <section>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-2">
                  <Icon name="plane" className="w-7 h-7 text-primary" />
                  <span>Before You Travel</span>
                </h2>
                <div className="space-y-4">
                  {[
                    {
                      action: 'Check Passport Validity',
                      detail: 'Ensure your NZ passport is valid and has blank pages for entry stamps.'
                    },
                    {
                      action: 'Book Your Flights',
                      detail: 'When booking, look for flights to major hubs: Beijing, Shanghai, Guangzhou, Xi\'an, Chengdu. All have visa-free immigration processing.'
                    },
                    {
                      action: 'Book CTS Tour or Accommodation',
                      detail: 'Secure your CTS tour booking or hotel reservation to present at immigration.'
                    },
                    {
                      action: 'Arrange Travel Insurance',
                      detail: 'While visa-free, comprehensive travel insurance is still strongly recommended (covers medical, cancellations, etc.)'
                    },
                    {
                      action: 'Download Useful Apps',
                      detail: 'WeChat Pay, Alipay (for payments), Baidu Maps (Google Maps doesn\'t work in China), Pleco (translation)'
                    },
                    {
                      action: 'Notify Your Bank',
                      detail: 'Let your NZ bank know your travel dates so they don\'t block international transactions.'
                    }
                  ].map((step, idx) => (
                    <div key={idx} className="flex gap-4 pb-4 border-b border-gray-200 last:border-b-0">
                      <div className="font-bold text-primary whitespace-nowrap min-w-fit">{step.action}</div>
                      <div className="text-gray-700">{step.detail}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Icon name="map-pin" className="w-7 h-7 text-primary" />
                  <span>China tours from Auckland & Christchurch</span>
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Once your passport and return tickets are sorted, most Kiwi travellers book an escorted package rather than stitching domestic trains alone.
                  Auckland is our primary international gateway; Christchurch connections are arranged on request. Jiangnan routes (Shanghai, Suzhou gardens,
                  Hangzhou) are a common first China trip — all mainland cities on one visa-free holiday when you stay within 30 days.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li>
                    <a href="/china-tours-from-auckland" className="text-primary font-medium underline-offset-2 hover:underline">
                      China tours from Auckland — departures &amp; inclusions
                    </a>
                  </li>
                  <li>
                    <a href="/china-tours-from-new-zealand" className="text-primary font-medium underline-offset-2 hover:underline">
                      China tours from New Zealand — compare routes nationwide
                    </a>
                  </li>
                  <li>
                    <a href="/suzhou-tours" className="text-primary font-medium underline-offset-2 hover:underline">
                      Suzhou tours from NZ — UNESCO gardens after Shanghai
                    </a>
                  </li>
                  <li>
                    <a href="/suzhou-travel-guide" className="text-primary font-medium underline-offset-2 hover:underline">
                      Suzhou travel guide — planning garden days on the ground
                    </a>
                  </li>
                  <li>
                    <a href="/tours/china/discovery/shanghai-surroundings" className="text-primary font-medium underline-offset-2 hover:underline">
                      Shanghai &amp; Beyond Discovery — sample Jiangnan itinerary
                    </a>
                  </li>
                </ul>
              </section>

              <VisaGuideOctoberCampaignCtas />

              {/* Eligibility & Exceptions */}
              <section>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-2">
                  <Icon name="alert-triangle" className="w-7 h-7 text-amber-500" />
                  <span>When You Still Need a Visa</span>
                </h2>
                <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-r-lg mb-6">
                  <p className="text-amber-900 font-semibold">
                    The visa-free policy applies to tourism, business, family visits, and transit only.
                  </p>
                </div>

                <div className="space-y-6">
                  {[
                    {
                      type: 'Work or Employment',
                      description: 'If you\'re being employed in China or working remotely for a Chinese company, you need a Z-Visa (Work Visa).',
                      solution: 'Apply at the Embassy before you travel. Allow 4-6 weeks.'
                    },
                    {
                      type: 'Study or Internship',
                      description: 'Students enrolled in Chinese institutions need an X-Visa (Study Visa) regardless of duration.',
                      solution: 'Your school will provide acceptance letter and JW202 form. Apply at the Embassy.'
                    },
                    {
                      type: 'Staying Longer Than 30 Days',
                      description: 'If your itinerary exceeds 30 days, you can\'t use visa-free entry. You\'d need to apply for an L-Visa or other category.',
                      solution: 'Book a shorter tour (30 days max), or apply for an L-Visa before departure.'
                    },
                    {
                      type: 'Residence or Long-Term Stay',
                      description: 'Moving to China, starting a business, or settling requires a residence permit, which needs a visa first.',
                      solution: 'Consult the Embassy on appropriate visa category. Allow 2-3 months.'
                    }
                  ].map((item, idx) => (
                    <div key={idx} className="border-l-4 border-amber-400 pl-6 py-4 bg-white border-r-0 rounded-r-lg">
                      <h4 className="font-bold text-lg text-gray-900 mb-1">{item.type}</h4>
                      <p className="text-gray-700 mb-2">{item.description}</p>
                      <p className="text-sm text-gray-600">
                        <strong>Solution:</strong> {item.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Key Facts */}
                <div className="bg-green-50 border-2 border-green-400 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-4 text-lg flex items-center gap-2">
                    <Icon name="check-circle" className="w-5 h-5 text-green-600" />
                    <span>Visa-Free Facts</span>
                  </h4>
                  <div className="space-y-3 text-sm text-gray-700">
                    <p><strong>Duration:</strong> Up to 30 days</p>
                    <p><strong>Valid Until:</strong> 31 Dec 2028</p>
                    <p><strong>Cost:</strong> FREE ($0)</p>
                    <p><strong>Processing:</strong> Instant at immigration</p>
                    <p className="text-xs text-green-900 mt-4 pt-4 border-t-2 border-green-200">
                      No application forms, no waiting, no embassy visits required!
                    </p>
                  </div>
                </div>

                {/* Simple Checklist */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Icon name="file-text" className="w-5 h-5 text-primary" />
                    <span>What to Bring</span>
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2">
                      <Icon name="check" className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Passport (NZ)</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon name="check" className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Return flight booking</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon name="check" className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Hotel/CTS itinerary</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon name="check" className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Credit card or cash</span>
                    </li>
                  </ul>
                  <p className="text-xs text-blue-900 mt-4 pt-4 border-t border-blue-200">
                    That's it! No forms, photos, or employment letters needed.
                  </p>
                </div>

                {/* CTS Support Box */}
                <div className="bg-primary/10 border border-primary/30 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Icon name="message" className="w-5 h-5 text-primary" />
                    <span>Need Help?</span>
                  </h4>
                  <p className="text-sm text-gray-700 mb-4">
                    Have questions about visa-free entry or need travel documents? Our team is here to help.
                  </p>
                  <a
                    href="/contact"
                    className="inline-block bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm w-full text-center"
                  >
                    Contact CTS
                  </a>
                </div>

                {/* Useful Links */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Icon name="map-pin" className="w-5 h-5 text-primary" />
                    <span>Resources</span>
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a
                        href="https://nz.china-embassy.gov.cn/eng/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        Chinese Embassy (NZ) ↗
                      </a>
                    </li>
                    <li>
                      <a
                        href="/best-time-to-visit-china"
                        className="text-primary hover:underline"
                      >
                        Best Time to Visit ↗
                      </a>
                    </li>
                    <li>
                      <a
                        href="/china-tours"
                        className="text-primary hover:underline"
                      >
                        Browse Tours ↗
                      </a>
                    </li>
                    <li>
                      <a href="/suzhou-travel-guide" className="text-primary hover:underline">
                        Suzhou travel guide ↗
                      </a>
                    </li>
                    <li>
                      <a href="/suzhou-tours" className="text-primary hover:underline">
                        Suzhou tours from NZ ↗
                      </a>
                    </li>
                    <li>
                      <a href="/china-tours-from-auckland" className="text-primary hover:underline">
                        Tours from Auckland ↗
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* FAQs */}
      <FAQSection faqs={chinaVisaGuideMeta.faqs} />

      {/* Related Resources */}
      <RelatedGuides guides={relatedGuides} />

      {/* Final CTA */}
      <CTASection
        title="Ready to Visit China Visa-Free?"
        description="Book your CTS tour today. No visa application needed—just bring your passport and start your China adventure. We're here to help at every step."
        primaryButtonText="Browse CTS Tours"
        primaryButtonLink="/china-tours"
        secondaryButtonText="Contact Our Team"
        secondaryButtonLink="/contact"
      />
    </>
  );
}
