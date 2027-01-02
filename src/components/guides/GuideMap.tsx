'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MAP_CITIES, MAP_VIEWS, projectToMap, type MapViewName } from '@/lib/data/guide-map';
import { trackGuideHub, type GuideSummary } from './guide-hub';

const percent = (value: number, total: number) => `${((value / total) * 100).toFixed(2)}%`;

function MapCanvas({
  viewName,
  className,
  selectedId,
  onSelect,
}: {
  viewName: MapViewName;
  className: string;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const view = MAP_VIEWS[viewName];
  const pins = MAP_CITIES.map((city) => ({ city, pin: projectToMap(city.coords, view), label: city.label[viewName] }));

  return (
    <div className={`relative isolate overflow-hidden bg-[#DCEBF3] ${className}`}>
      {/* Lazy, so the drawing for the other screen size (display: none) is never downloaded. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={view.image} alt="" width={view.width} height={view.height} loading="lazy" className="block h-auto w-full" />
      <svg viewBox={`0 0 ${view.width} ${view.height}`} aria-hidden="true" className="absolute inset-0 h-full w-full">
        {pins.map(({ city, pin, label }) => (
          <line
            key={city.id}
            x1={pin.x}
            y1={pin.y}
            x2={label[0]}
            y2={label[1]}
            stroke="#B61E2E"
            strokeOpacity=".55"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {pins.map(({ city, pin }) => (
        <span
          key={city.id}
          aria-hidden="true"
          className={`pointer-events-none absolute z-10 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white md:h-3 md:w-3 ${
            city.id === selectedId ? 'bg-primary ring-4 ring-primary/30' : 'bg-accent ring-1 ring-accent/40'
          }`}
          style={{ left: percent(pin.x, view.width), top: percent(pin.y, view.height) }}
        />
      ))}
      {pins.map(({ city, label }) => {
        const selected = city.id === selectedId;
        return (
          <button
            key={city.id}
            type="button"
            data-city={city.id}
            aria-pressed={selected}
            onClick={() => onSelect(city.id)}
            className={`group absolute flex h-11 max-[349px]:h-9 -translate-x-1/2 -translate-y-1/2 items-center focus:outline-none ${selected ? 'z-20' : 'z-0'}`}
            style={{ left: percent(label[0], view.width), top: percent(label[1], view.height) }}
          >
            <span
              className={`whitespace-nowrap rounded-full border px-2.5 py-[3px] text-sm font-semibold leading-[22px] max-[349px]:px-1.5 max-[349px]:text-xs shadow-sm group-focus-visible:outline group-focus-visible:outline-[3px] group-focus-visible:outline-offset-2 group-focus-visible:outline-accent xl:px-3 xl:text-[15px] ${
                selected
                  ? 'border-primary bg-primary text-white'
                  : 'border-[#d9cfbd] bg-white text-accent group-hover:border-primary group-hover:text-primary'
              }`}
            >
              {city.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function GuideMap({
  guides,
  onGuideOpen,
}: {
  guides: GuideSummary[];
  onGuideOpen: (guide: GuideSummary) => void;
}) {
  const [selectedId, setSelectedId] = useState(MAP_CITIES[0].id);
  const city = MAP_CITIES.find((c) => c.id === selectedId) ?? MAP_CITIES[0];
  const cityGuides = city.guideSlugs.flatMap((slug) => guides.find((g) => g.slug === slug) ?? []);
  const image = city.image ?? cityGuides[0]?.heroImage;
  const links = [
    ...cityGuides.map((g) => ({ name: g.destinationName, href: `/${g.slug}`, onOpen: () => onGuideOpen(g) })),
    ...(city.stays ?? []).map((stay) => ({
      ...stay,
      onOpen: () => trackGuideHub('guide_hub_stay_open', { city: city.id, link_url: stay.href }),
    })),
  ];
  const heading =
    cityGuides.length > 0
      ? `${cityGuides.length} ${cityGuides.length === 1 ? 'guide' : 'guides'} here`
      : `${links.length} short ${links.length === 1 ? 'stay' : 'stays'} here`;

  const select = (id: string) => {
    setSelectedId(id);
    trackGuideHub('guide_hub_map_city_select', { city: id });
  };

  return (
    <section aria-labelledby="guide-map-heading" className="container py-12 md:py-16">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Explore by place</p>
      <h2 id="guide-map-heading" className="text-balance font-serif text-3xl leading-tight text-accent md:text-5xl">
        Where would you like to go?
      </h2>
      <p className="mt-3 text-lg text-gray-600">Choose a city to see what’s there.</p>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(640px,1.5fr)_minmax(0,1fr)] lg:gap-6">
        <div>
          <MapCanvas
            viewName="mobile"
            className="-mx-4 border-y border-warm-200 md:hidden"
            selectedId={city.id}
            onSelect={select}
          />
          <MapCanvas
            viewName="desktop"
            className="hidden rounded-2xl border border-warm-200 md:block"
            selectedId={city.id}
            onSelect={select}
          />
        </div>

        <div
          aria-live="polite"
          // Photo last on phones: the name of the city just tapped has to show without scrolling.
          className="flex flex-col-reverse overflow-hidden rounded-2xl border border-warm-200 bg-white md:max-lg:flex-row lg:flex-col"
        >
          {image && (
            <div className="relative h-40 shrink-0 bg-warm-100 md:max-lg:h-auto md:max-lg:w-2/5 lg:h-auto lg:min-h-[12rem] lg:flex-1">
              <Image
                key={image}
                src={image}
                alt=""
                fill
                sizes="(max-width: 767px) 100vw, 40vw"
                className={`object-cover ${city.image ? '' : cityGuides[0]?.heroImageClassName ?? ''}`}
              />
            </div>
          )}
          <div className="p-5 md:flex-1 md:p-6 lg:flex-none">
            <h3 className="font-serif text-2xl text-accent md:text-3xl">{city.name}</h3>
            <p className="mt-2 leading-7 text-gray-600">{city.blurb}</p>
            <p className="mt-4 text-sm font-semibold text-gray-600">{heading}</p>
            <ul className="mt-1">
              {links.map((link) => (
                <li key={link.href} className="border-t border-warm-200">
                  <Link
                    href={link.href}
                    onClick={link.onOpen}
                    className="flex min-h-[46px] items-center justify-between gap-4 font-semibold text-primary hover:underline"
                  >
                    {link.name}
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
