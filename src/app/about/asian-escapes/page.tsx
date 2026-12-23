import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'AsiaScape Holidays | Our Ground Partner in China | CTS Tours',
  description:
    'AsiaScape Holidays is CTS Tours’ ground partner in China, providing guides, drivers and ground arrangements while CTS Tours looks after your booking from Auckland.',
  keywords: [
    'AsiaScape Holidays',
    'CTS Tours China',
    'China ground partner',
    'China tours New Zealand',
    'airport meet and greet China',
  ],
  alternates: { canonical: '/about/asian-escapes' },
};

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-gray-700 leading-relaxed">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AsianEscapesPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-accent py-20 text-white md:py-24">
        <Image
          src="/images/tours/great-wall-green-1600.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-accent/85 via-accent/70 to-accent/90" aria-hidden />
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto mb-8 flex max-w-lg justify-center rounded-2xl bg-white/95 p-6 shadow-xl ring-1 ring-white/30 md:mb-10 md:p-8">
            <Image
              src="/images/brand/asiascape-holidays-logo.png"
              alt="AsiaScape Holidays logo — map pin with Asian motifs and wordmark"
              width={440}
              height={280}
              className="h-auto w-full max-w-[min(100%,360px)] object-contain"
              priority
            />
          </div>
          <p className="mb-4 text-center text-sm font-semibold uppercase tracking-wider text-secondary">
            Our partner on the ground in China
          </p>
          <h1 className="mx-auto max-w-4xl text-center font-serif text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
            AsiaScape Holidays — who meets you when you land
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="space-y-6 text-lg leading-relaxed text-gray-700">
            <p>
              AsiaScape Holidays is our partner on the ground in China. CTS Tours brings these journeys to New
              Zealand travellers and looks after your booking from our Auckland office.
            </p>
            <p>
              AsiaScape Holidays looks after the ground side of your trip in China: guides, drivers and ground
              arrangements.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-warm-200 bg-warm-50/50 py-16 md:py-20">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-10 font-serif text-2xl font-bold text-gray-900 md:text-3xl">
            What you can expect on the ground
          </h2>

          <div className="space-y-12">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-accent">When you arrive</h3>
              <BulletList
                items={[
                  'Airport meet and greet with clear AsiaScape signage so you know who to look for',
                  'A local AsiaScape representative on hand to help straight away',
                  'Coordinated transfer to your hotel — no guesswork or long waits',
                ]}
              />
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold text-accent">During your trip</h3>
              <BulletList
                items={[
                  'Professional local guides and drivers, organised by AsiaScape',
                  'AsiaScape flags and branding at meeting points so groups are easy to spot',
                  'Transfers, sightseeing, and day-to-day logistics handled as one flow',
                ]}
              />
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold text-accent">Extras (where your programme includes them)</h3>
              <BulletList
                items={[
                  'Branded lanyards, hats, or umbrellas on some departures for easy group recognition',
                  "Emergency contact through AsiaScape's local teams",
                  'Practical help when you need it — from dining suggestions to arranging support if something goes wrong',
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-8 font-serif text-2xl font-bold text-gray-900 md:text-3xl">
            Why that matters for your holiday
          </h2>
          <BulletList
            items={[
              'Less uncertainty for first-time visitors to China — you know exactly who is meeting you after a long flight',
              'A simple story: look for the AsiaScape sign; your guide and driver come from the same ground partner',
              'Guides, drivers and ground arrangements in China are looked after by AsiaScape Holidays',
              'CTS Tours looks after your advice and booking from our Auckland office',
              'A managed handoff from plane to hotel and each day after — not left to chance at the kerb',
            ]}
          />

          <p className="mt-10 text-lg leading-relaxed text-gray-700">
            <strong>CTS and AsiaScape together:</strong> CTS Tours brings these journeys to New Zealand
            travellers and looks after your booking, and AsiaScape Holidays looks after the ground side in China.
          </p>
        </div>
      </section>

      <section className="bg-accent py-16 text-white md:py-20">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-6 text-center font-serif text-xl font-bold uppercase tracking-wide text-white/95 md:text-2xl">
            In plain words
          </h2>
          <blockquote className="rounded-2xl border border-white/20 bg-white/10 p-8 text-lg leading-relaxed text-white/95 backdrop-blur-sm md:p-10">
            When you arrive in China, the AsiaScape team meets you at the airport — they are our partner on the
            ground. You will see their signage right away. They look after the ground side of your trip:
            your guide, your driver, your transfers, and the day-to-day running order.
          </blockquote>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-warm-50/50">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <h2 className="font-serif text-2xl font-bold text-gray-900 md:text-3xl">
                Our partner on the ground
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                AsiaScape team members at work on the Great Wall during a live CTS tour. They carry AsiaScape
                signage, lead the group through ticketing and entry, and manage the full day on site.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/images/great-wall-cts-1.jpg"
                  alt="AsiaScape staff member with CTS Tours signage at the Great Wall of China"
                  width={480}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/images/great-wall-cts-2.jpg"
                  alt="AsiaScape staff member with CTS Tours signage at the Great Wall of China"
                  width={480}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
