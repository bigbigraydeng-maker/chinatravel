import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import TailorMadeForm from '@/components/TailorMadeForm';
import TrustBar from '@/components/TrustBar';
import SchemaMarkup from '@/components/SchemaMarkup';
import FAQSection from '@/components/FAQSection';
import { buildCtsPageMetadata } from '@/lib/seo-metadata';
import { generateBreadcrumbListSchema, generateWebPageSchema } from '@/lib/schema-seo';
const PAGE_PATH = '/tailor-made';
const PAGE_TITLE = 'Private & Tailor-Made China Tours from NZ';
const PAGE_DESCRIPTION =
  'Private and tailor-made China tours planned with our Auckland team. Your own dates, pace, guide and driver, quoted in New Zealand dollars for your trip.';

export async function generateMetadata(): Promise<Metadata> {
  return buildCtsPageMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: PAGE_PATH,
    ogImagePath:
      'https://qbturrydultenhlfmdcm.supabase.co/storage/v1/object/public/tour-images/forbidden-city-aerial.jpg',
    ogImageAlt: 'The Forbidden City in Beijing from above',
    keywords: [
      'private China tours',
      'tailor made China tours',
      'private China tour New Zealand',
      'China family tours',
      'China itinerary 2 weeks',
      'China itinerary 3 weeks',
    ],
    ogType: 'website',
    openGraphTitle: PAGE_TITLE,
    openGraphDescription: PAGE_DESCRIPTION,
  });
}


const ideas = [
  {title:'Your first China journey',body:'Practical tips for your first China trip, from useful apps to getting around.',href:'/blog/first-time-china-travel-tips',image:'planner-palace',alt:'Palace architecture in Beijing'},
  {title:'Slow down and explore',body:'Explore Hangzhou’s West Lake, quiet causeways, tea villages and gardens.',href:'/blog/west-lake-hangzhou-travel-guide',image:'planner-westlake',alt:'West Lake in Hangzhou'},
  {title:'Follow the flavours',body:'Discover Peking duck, regional specialities and local dishes to try on your journey.',href:'/local-food-guide',image:'planner-food',alt:'Peking duck being carved by a chef'},
];
// Each claim below repeats something already published on the site: the private
// car, driver and guide from /china-tours-for-seniors, custom tours for couples,
// families and special interests from /china-tours-from-new-zealand, and the
// group/private trade-offs from the tour-planning FAQ. Those pages disagree on
// how much more a private tour costs, so no figure is given here.
const comparison = [
  { label: 'Dates', group: 'Set departure dates', priv: 'Your own dates' },
  { label: 'Pace', group: 'Set for the whole group', priv: 'As full or as relaxed as you like' },
  { label: 'Route', group: 'A published itinerary', priv: 'Built around your interests' },
  { label: 'Getting around each city', group: 'By coach, with the group', priv: 'By car, with your own driver and guide' },
  { label: 'Company', group: 'A small group of fellow travellers', priv: 'Only the people you choose' },
  { label: 'Price', group: 'Usually lower per person', priv: 'Quoted for your trip' },
];
const travellers = [
  { title: 'Couples', body: 'Plan an anniversary, a honeymoon or simply time away together, just the two of you.' },
  { title: 'Families', body: 'Tell us your children’s ages. We can plan earlier starts and free afternoons, or build in rest days between busy ones.' },
  { title: 'Retired travellers', body: 'Ask for a gentler pace, longer rests at your hotel, a cable car at the Great Wall and touring by car.' },
  { title: 'Special interests', body: 'Food, history or photography: your interests decide where you go and how long you stay.' },
];
const routes = [
  { length: 'About 10 days', title: 'Beijing and Xi’an', body: 'The Great Wall and the Forbidden City in Beijing, then a high-speed train to Xi’an for the Terracotta Warriors. A short, focused first look at China.', cta: 'See A Tale of Two Cities, 10 days', href: '/tours/china/discovery/beijing-xian', image: '/images/cts-upgrade/experience-wall.webp', alt: 'Stone steps leading to a watchtower on the Great Wall of China' },
  { length: 'About 2 weeks', title: 'Beijing, Xi’an, Hangzhou and Shanghai', body: 'Imperial history in Beijing and Xi’an, then West Lake and Longjing tea in Hangzhou, finishing in Shanghai.', cta: 'See Best of China, 15 days', href: '/tours/china/discovery/essentials', image: '/images/cts-upgrade/search-bund.webp', alt: 'Shanghai skyline and Waibaidu Bridge at dusk' },
  { length: 'About 3 weeks', title: 'Shanghai, the Yangtze, Chongqing, Chengdu and Zhangjiajie', body: 'The Three Gorges by river, the Leshan Giant Buddha and the sandstone peaks of Zhangjiajie. One for travellers who want landscapes as much as cities.', cta: 'See Natural China, 19 days', href: '/tours/china/signature/landscapes', image: '/images/tours/three-gorges-cruise-1600.jpg', alt: 'The Yangtze River in the Three Gorges' },
];
const priceFactors = ['How many cities you visit', 'How many days you travel', 'The hotels you choose', 'How many people travel together', 'Whether international flights are included'];
const faqs: { question: string; answer: string; link?: { href: string; label: string } }[] = [
  {question:'How much does a private China tour cost?',answer:'It depends on the cities you visit, how many days you travel, the hotels you choose and how many of you there are. A private tour usually costs more per person than a small-group tour. Tell us your plans and our Auckland team will quote your trip in New Zealand dollars.'},
  {question:'How many days do I need for China?',answer:'Ten to fourteen days is a practical starting point for two or three regions. Three weeks gives you time to add places such as Yunnan, Sichuan, Guilin or Zhangjiajie without rushing.'},
  {question:'Should I choose a group tour or a private tour?',answer:'Choose a small-group tour if you would like everything organised on set dates and enjoy travelling with others. Choose a private tour if you want your own dates, your own pace or a route built around your interests.',link:{href:'/small-group-china-tours',label:'Compare our small-group China tours'}},
  {question:'Will we have an English-speaking guide?',answer:'Yes. Like our group tours, private tours have English-speaking guides. AsiaScape Holidays, our ground partner in China, looks after guides, drivers and ground arrangements, and our Auckland team looks after your booking.'},
  {question:'Do New Zealanders need a visa for China?',answer:'For most holidays, no. New Zealand ordinary passport holders can usually enter China visa-free for up to 30 days, under the policy published to 31 December 2028. Please confirm the latest rules before you book.',link:{href:'/china-visa-guide-for-new-zealanders',label:'Read the China entry guide for New Zealanders'}},
  {question:'Do I need a finished itinerary before enquiring?',answer:'No. Share your interests, approximate timing and budget. Our team can help with destinations, routing and a suitable pace.'},
  {question:'Can I travel beyond China?',answer:'Yes. Tell us if you are considering Japan, Vietnam or a multi-country itinerary. Our Asia specialists will discuss a suitable route.'},
  {question:'Does submitting this form make a booking?',answer:'No. This is an enquiry. CTS will discuss your trip, prepare a proposal and confirm availability and pricing before you decide to book.'},
  {question:'Can I request theme parks or a particular experience?',answer:'Yes. Tell us the experience you have in mind, such as Universal Beijing Resort. Visits, tickets and any additional costs need to be checked and confirmed in your proposal.'},
];
export default function TailorMadePage() {
 return <div className="bg-surface text-ink">
  <SchemaMarkup data={[generateWebPageSchema(PAGE_TITLE,PAGE_DESCRIPTION,PAGE_PATH),generateBreadcrumbListSchema([{name:'Home',url:'/'},{name:'Tailor Made',url:PAGE_PATH}])]} />
  <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
    <div><p className="mb-5 text-xs font-semibold uppercase tracking-[.22em] text-primary">A journey designed around you</p><h1 className="text-balance font-serif text-4xl leading-tight md:text-6xl">Private and <span className="whitespace-nowrap">tailor-made</span> <span className="whitespace-nowrap">China tours.</span>{' '}<span className="block text-primary">Your kind of journey.</span></h1><p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted">Your dates, your pace, your interests. Tell our Auckland specialists what you love, and we’ll plan a China holiday around you, with your own guide and driver when you get there.</p><a href="#enquiry-form" className="mt-8 inline-block rounded-lg bg-primary px-7 py-4 font-semibold text-white">Start planning my trip →</a><p className="mt-4 text-sm text-ink-muted">No obligation. A real specialist, from the first conversation.</p></div>
    <div className="relative aspect-[5/4] overflow-hidden rounded-t-[6rem] rounded-b-2xl"><Image unoptimized src="/images/cts-upgrade/planner-palace.webp" alt="Beijing palace rooftops, inspiration for a tailor-made China journey" fill priority sizes="(max-width:768px) 100vw, 50vw" className="object-cover"/></div>
  </section><TrustBar />
  <section className="bg-white py-14"><div className="mx-auto max-w-7xl px-4">
    <h2 id="group-or-private" className="font-serif text-3xl">Group tour or private tour?</h2>
    <p className="mt-4 max-w-2xl text-ink-muted">Both work well. It comes down to how much you want to shape the trip yourself.</p>
    <table aria-labelledby="group-or-private" className="mt-8 w-full border-collapse text-left">
      <thead><tr className="border-b border-warm-200"><td className="w-1/4 py-4 pr-3" /><th scope="col" className="px-3 py-4 align-bottom font-serif text-lg md:px-5 md:text-xl">Small-group tour</th><th scope="col" className="bg-surface px-3 py-4 align-bottom font-serif text-lg text-primary md:px-5 md:text-xl">Private tour</th></tr></thead>
      <tbody>{comparison.map(row=><tr key={row.label} className="border-b border-warm-200 align-top"><th scope="row" className="py-4 pr-3 font-semibold">{row.label}</th><td className="px-3 py-4 text-ink-muted md:px-5">{row.group}</td><td className="bg-surface px-3 py-4 md:px-5">{row.priv}</td></tr>)}</tbody>
    </table>
    <p className="mt-6"><Link href="/small-group-china-tours" className="font-semibold text-primary">See our small-group China tours&nbsp;→</Link></p>
  </div></section>
  <section className="mx-auto max-w-7xl px-4 py-16">
    <h2 className="font-serif text-3xl">Who are private tours for?</h2>
    <p className="mt-4 max-w-2xl text-ink-muted">We plan private China tours for couples, families, retired travellers and people with a particular interest.</p>
    <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{travellers.map(t=><div key={t.title} className="border-t border-secondary pt-5"><h3 className="font-serif text-xl">{t.title}</h3><p className="mt-3 text-ink-muted">{t.body}</p></div>)}</div>
  </section>
  <section className="bg-white py-14"><div className="mx-auto max-w-7xl px-4">
    <h2 className="font-serif text-3xl">China itinerary ideas to start from</h2>
    <p className="mt-4 max-w-2xl text-ink-muted">These follow routes we already run as group tours. We can lengthen, shorten or combine them to suit you.</p>
    <div className="mt-8 grid gap-6 md:grid-cols-3">{routes.map(r=><article key={r.href} className="flex flex-col overflow-hidden rounded-2xl border border-warm-200 bg-surface"><div className="relative aspect-[16/10]"><Image src={r.image} alt={r.alt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover"/></div><div className="flex flex-1 flex-col p-6"><p className="font-semibold text-primary">{r.length}</p><h3 className="mt-2 font-serif text-xl">{r.title}</h3><p className="mt-3 flex-1 leading-relaxed text-ink-muted">{r.body}</p><Link href={r.href} className="mt-5 font-semibold text-primary">{r.cta}&nbsp;→</Link></div></article>)}</div>
    <p className="mt-8 text-ink-muted">Thinking of Japan or Vietnam as well? Tell us in the enquiry form and we’ll discuss a suitable route.</p>
  </div></section>
  <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2 md:gap-14">
    <div><h2 className="font-serif text-3xl">What affects the price of a private tour?</h2><p className="mt-4 leading-relaxed text-ink-muted">Every private tour is quoted for your trip, in New Zealand dollars. You can review the itinerary, inclusions and price before you decide to book.</p><p className="mt-4 leading-relaxed text-ink-muted">CTS Tours is a TAANZ member, and client funds are held in a TAANZ-bonded trust account.</p><a href="#enquiry-form" className="mt-6 inline-block rounded-lg bg-primary px-7 py-4 font-semibold text-white">Ask for a quote →</a></div>
    <ul className="divide-y divide-warm-200 border-y border-warm-200">{priceFactors.map(f=><li key={f} className="py-4">{f}</li>)}</ul>
  </section>
  <section className="mx-auto max-w-7xl px-4 py-16"><p className="text-xs font-semibold uppercase tracking-widest text-primary">A little inspiration</p><h2 className="mt-3 font-serif text-3xl">There’s more than one way to see China.</h2><p className="mt-4 text-ink-muted">Explore our China travel guides for ideas to shape your own journey.</p><div className="mt-8 grid gap-6 md:grid-cols-3">{ideas.map(i=><Link key={i.title} href={i.href} className="overflow-hidden rounded-2xl border border-warm-200 bg-white"><div className="relative aspect-[16/10]"><Image unoptimized src={'/images/cts-upgrade/'+i.image+'.webp'} alt={i.alt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover"/></div><div className="p-6"><h3 className="font-serif text-xl">{i.title}</h3><p className="mt-3 text-sm leading-relaxed text-ink-muted">{i.body}</p><p className="mt-5 font-semibold text-primary">Read the guide →</p></div></Link>)}</div></section>
  <section className="bg-white py-14"><div className="mx-auto max-w-7xl px-4"><h2 className="font-serif text-3xl">From an idea to your itinerary.</h2><div className="mt-8 grid gap-8 md:grid-cols-3">{[['01','Tell us your ideas','A few details are enough to begin. Tell us what matters most to you.'],['02','Shape it together','Your specialist helps refine the route, pace, hotels and budget.'],['03','Confirm your journey','Review your proposal, inclusions and availability before booking.']].map(([n,t,b])=><div key={n} className="border-t border-secondary pt-5"><span className="text-sm text-primary">{n}</span><h3 className="mt-3 font-serif text-2xl">{t}</h3><p className="mt-3 text-ink-muted">{b}</p></div>)}</div></div></section>
  <section id="enquiry-form" className="mx-auto grid max-w-7xl scroll-mt-24 items-start gap-10 px-4 py-16 lg:grid-cols-[1fr_2fr]">
    <aside className="lg:sticky lg:top-28"><p className="text-xs font-semibold uppercase tracking-widest text-primary">Let’s make it yours</p><h2 className="mt-4 font-serif text-3xl">Your journey starts with a conversation.</h2><p className="mt-5 leading-relaxed text-ink-muted">Not sure about dates or destinations? Leave them flexible. Your specialist will help you work it out.</p><div className="mt-8 flex items-center gap-4"><Image unoptimized src="/images/cts-upgrade/baker.webp" alt="Baker Gu, CTS travel specialist" width={72} height={72} className="h-18 w-18 rounded-full object-cover"/><div><Link href="/experts/baker-gu" className="font-semibold text-primary">Meet Baker Gu →</Link><p className="text-sm text-ink-muted">Your China travel specialist</p></div></div><a href="tel:0800287888" className="mt-6 inline-block font-semibold">Prefer to talk? 0800 CTS 888</a></aside>
    <Suspense fallback={<p>Loading your enquiry form…</p>}><TailorMadeForm /></Suspense>
  </section><FAQSection faqs={faqs} subtitle="Planning a private or tailor-made China tour from New Zealand" contactHref="#enquiry-form" />
 </div>;
}
