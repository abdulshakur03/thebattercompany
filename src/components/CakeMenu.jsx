import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { CAKE_FILTERS, CAKES, formatNaira } from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function CakeMenu({ orderItems, onAddToOrder }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const { ref, isVisible } = useRevealOnScroll();

  const filteredCakes =
    activeFilter === 'all'
      ? CAKES
      : CAKES.filter((cake) => cake.category === activeFilter);

  return (
    <section
      id="cakes"
      ref={ref}
      className={`bg-warm-cream py-section-sm md:py-section-lg reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl flex flex-col gap-3">
            <span className="font-body text-label-md font-semibold text-terracotta-dark uppercase tracking-wider">
              Signature Menu
            </span>
            <h2 className="font-headline font-bold text-headline-lg-mobile md:text-headline-lg text-deep-chocolate-brown text-balance">
              Our Best-Selling Cakes
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter cakes by category"
            className="flex flex-wrap items-center gap-2.5"
          >
            {CAKE_FILTERS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-5 py-2.5 rounded-full transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-deep-chocolate-brown text-pure-white'
                      : 'bg-soft-beige text-deep-chocolate-brown hover:bg-burnt-orange hover:text-pure-white'
                  }`}
                >
                  <span className="font-body text-label-lg font-semibold">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {filteredCakes.map((cake) => {
            const inCart = orderItems.some((item) => item.name === cake.name);
            return (
              <article
                key={cake.id}
                className="h-full bg-pure-white rounded-lg p-5 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-state-change ease-state-change flex flex-col justify-between gap-4 border border-warm-border"
              >
                <div className="flex flex-col gap-4">
                  <div className="rounded-md overflow-hidden bg-soft-beige">
                    <ResilientImage
                      src={cake.image}
                      alt={cake.alt}
                      fallbackLabel={cake.name}
                      className="w-full h-56 object-cover"
                    />
                  </div>
                  <header className="flex flex-col gap-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-headline font-semibold text-headline-sm text-deep-chocolate-brown">
                        {cake.name}
                      </h3>
                      <p className="font-body font-semibold text-title-lg text-terracotta-dark tabular-nums shrink-0">
                        {formatNaira(cake.price)}
                      </p>
                    </div>
                    <p className="font-body text-body-sm text-warm-muted">{cake.description}</p>
                  </header>
                </div>

                <footer>
                  <button
                    type="button"
                    onClick={() => onAddToOrder(cake)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-pure-white transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange focus-visible:ring-offset-2 whitespace-nowrap ${
                      inCart
                        ? 'bg-burnt-orange hover:bg-terracotta-dark'
                        : 'bg-deep-chocolate-brown hover:bg-burnt-orange'
                    }`}
                  >
                    {inCart ? (
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span className="font-body text-label-lg font-semibold">
                      {inCart ? 'Added to Order' : 'Add to Order'}
                    </span>
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
