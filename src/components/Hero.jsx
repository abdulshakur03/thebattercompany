import { useEffect, useState } from 'react';
import { GALLERY_ITEMS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

const SLIDE_INTERVAL_MS = 3000;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="home"
      className="bg-warm-cream py-section-sm md:py-section-lg overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <h1 className="font-headline font-bold text-display-lg-mobile md:text-display-lg text-deep-chocolate-brown text-balance">
            Cakes That Steal The Show
          </h1>

          <p className="font-body text-body-lg text-warm-muted max-w-prose text-pretty">
            Handcrafted daily with real cultured butter, Belgian chocolate, and Madagascar vanilla.
            From intimate birthdays to grand tiered weddings, every slice is baked to be
            remembered.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#order-cta"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-deep-chocolate-brown text-pure-white hover:bg-burnt-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change shadow-md whitespace-nowrap shrink-0"
            >
              <span className="font-body text-label-lg font-semibold">Order Your Cake</span>
            </a>

            <a
              href="#cakes"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border-2 border-burnt-orange text-terracotta-dark bg-transparent hover:bg-burnt-orange hover:text-pure-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="font-body text-label-lg font-semibold">View Our Cakes</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 relative flex justify-center">
          <div
            className="relative w-full max-w-lg"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="rounded-xl overflow-hidden shadow-xl bg-soft-beige p-3 animate-hero-float">
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-lg bg-soft-beige">
                {GALLERY_ITEMS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={item.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                        isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.alt}
                        fallbackLabel={item.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className="mt-5 flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Hero cake slideshow"
            >
              {GALLERY_ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${item.label}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange focus-visible:ring-offset-2 ${
                      isActive
                        ? 'w-6 bg-deep-chocolate-brown'
                        : 'w-2 bg-warm-outline hover:bg-burnt-orange'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
