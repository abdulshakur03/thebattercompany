import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { ref, isVisible } = useRevealOnScroll();

  const totalSlides = TESTIMONIALS.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const goToSlide = (index) => {
    setCurrentSlide((index + totalSlides) % totalSlides);
  };

  return (
    <section
      id="reviews"
      ref={ref}
      className={`bg-warm-cream py-section-sm md:py-section-lg ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl">
        <div className="aos-heading text-center max-w-xl mx-auto mb-10 flex flex-col gap-3">
          <span className="font-body text-label-md font-semibold text-terracotta-dark uppercase tracking-wider">
            Client Love
          </span>
          <h2 className="font-headline font-bold text-headline-lg-mobile md:text-headline-lg text-deep-chocolate-brown text-balance">
            Sweet Words From Happy Tables
          </h2>
        </div>

        <div
          className="aos-card relative bg-pure-white rounded-xl p-6 md:p-10 shadow-md border border-warm-border overflow-hidden"
          style={{ '--aos-delay': '140ms' }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="flex transition-transform duration-surface-enter ease-surface-enter"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {TESTIMONIALS.map((review) => (
              <article
                key={review.id}
                className="w-full shrink-0 flex flex-col items-center text-center gap-5 px-2"
              >
                <ResilientImage
                  src={review.avatar}
                  alt={review.name}
                  fallbackLabel={review.name}
                  fallbackVariant="avatar"
                  className="w-20 h-20 rounded-full object-cover border-2 border-soft-beige shadow-sm"
                />

                <div
                  className="flex items-center gap-1 text-burnt-orange"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-5 h-5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="font-body text-body-lg text-warm-ink max-w-prose">
                  “{review.quote}”
                </blockquote>

                <div>
                  <p className="font-body font-semibold text-title-md text-deep-chocolate-brown">
                    {review.name}
                  </p>
                  <p className="font-body text-body-sm text-warm-muted">{review.location}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goToSlide(currentSlide - 1)}
              aria-label="Previous review"
              className="w-10 h-10 rounded-full bg-soft-beige text-deep-chocolate-brown hover:bg-burnt-orange hover:text-pure-white transition-colors duration-state-change flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Choose review">
              {TESTIMONIALS.map((review, index) => {
                const isActive = index === currentSlide;
                return (
                  <button
                    key={review.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Review ${index + 1}`}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange focus-visible:ring-offset-2 ${
                      isActive ? 'bg-deep-chocolate-brown' : 'bg-warm-outline'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goToSlide(currentSlide + 1)}
              aria-label="Next review"
              className="w-10 h-10 rounded-full bg-soft-beige text-deep-chocolate-brown hover:bg-burnt-orange hover:text-pure-white transition-colors duration-state-change flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
