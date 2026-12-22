import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HERO_SLIDES = [
  {
    src: 'https://images.unsplash.com/photo-1578985545158-1f66043e36a9?auto=format&fit=crop&w=1600&q=80',
    alt: 'Rich freshly baked chocolate cake with ganache',
  },
  {
    src: 'https://images.unsplash.com/photo-1771129859451-26dd3fa2e757?auto=format&fit=crop&w=1600&q=80',
    alt: 'Velvety red velvet layer cake with cream cheese frosting',
  },
  {
    src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1600&q=80',
    alt: 'Freshly baked golden artisanal bread loaves',
  },
  {
    src: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=1600&q=80',
    alt: 'Assorted freshly baked gourmet cupcakes',
  },
  {
    src: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1600&q=80',
    alt: 'Three-tier birthday and celebration cake',
  },
];

const SLIDE_INTERVAL_MS = 4000;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Preload all slideshow images so transitions never flicker or go blank
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, []);

  // Auto-advance every 4 seconds unless paused on hover
  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured cakes and breads slideshow"
      className="relative w-full min-h-[85vh] md:min-h-screen overflow-hidden flex items-center bg-deep-chocolate-brown"
    >
      {/* Stacked full-width background slides with smooth cross-fade */}
      <div className="absolute inset-0 pointer-events-none">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              aria-hidden={!isActive}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out will-change-[opacity] ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            />
          );
        })}
      </div>

      {/* Consistent dark brown gradient overlay on top of every slide */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,rgba(92,36,16,0.88)_0%,rgba(92,36,16,0.62)_100%)] md:bg-[linear-gradient(to_right,rgba(92,36,16,0.75)_0%,rgba(92,36,16,0.35)_100%)]"
      />

      {/* Bottom fade for depth and contrast behind slide indicators */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 pointer-events-none bg-[linear-gradient(to_top,rgba(92,36,16,0.75)_0%,rgba(92,36,16,0)_100%)]"
      />

      {/* Static foreground content: left-aligned, vertically centred */}
      <div className="relative z-10 w-full site-container max-w-7xl mx-auto px-page-margin md:px-20 lg:px-24 xl:!px-24 pt-24 pb-20 md:py-28">
        <div className="max-w-2xl xl:max-w-3xl 2xl:max-w-4xl flex flex-col items-start gap-4 xl:gap-5">
          <h1 className="font-headline font-bold text-4xl sm:text-5xl md:text-display-lg xl:text-[72px] min-[1920px]:text-[84px] text-warm-cream leading-[1.12] xl:leading-[1.06] text-balance drop-shadow-sm">
            Freshly Baked. Beautifully Made.
          </h1>

          <p className="font-body text-lg sm:text-xl md:text-2xl xl:text-[26px] text-warm-cream/95 max-w-xl xl:max-w-2xl text-pretty drop-shadow-sm">
            Cakes &amp; Breads baked fresh daily in Karu
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#order-cta"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[42px] rounded-xl bg-deep-chocolate-brown text-pure-white hover:bg-burnt-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-cream focus-visible:ring-offset-2 focus-visible:ring-offset-deep-chocolate-brown transition-colors duration-state-change ease-state-change shadow-md whitespace-nowrap shrink-0"
            >
              <span className="font-body text-[15px] leading-snug font-semibold">
                Order Your Cake
              </span>
            </a>

            <a
              href="#cakes"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[42px] rounded-xl border-2 border-pure-white text-pure-white bg-transparent hover:bg-pure-white hover:text-deep-chocolate-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-cream focus-visible:ring-offset-2 focus-visible:ring-offset-deep-chocolate-brown transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="font-body text-[15px] leading-snug font-semibold">
                View Our Cakes
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Desktop left / right navigation arrows */}
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Previous slide"
        className="hidden md:flex items-center justify-center absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-deep-chocolate-brown/55 text-warm-cream border border-warm-cream/35 hover:bg-burnt-orange hover:border-burnt-orange backdrop-blur-sm transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-cream"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goToNext}
        aria-label="Next slide"
        className="hidden md:flex items-center justify-center absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-deep-chocolate-brown/55 text-warm-cream border border-warm-cream/35 hover:bg-burnt-orange hover:border-burnt-orange backdrop-blur-sm transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-cream"
      >
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Clickable bottom slide dots */}
      <div
        role="tablist"
        aria-label="Hero slideshow indicators"
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show slide ${index + 1}: ${slide.alt}`}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-cream focus-visible:ring-offset-2 focus-visible:ring-offset-deep-chocolate-brown ${
                isActive
                  ? 'w-7 bg-warm-cream'
                  : 'w-2.5 bg-warm-cream/45 hover:bg-warm-cream/80'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
