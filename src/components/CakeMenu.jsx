import { Check, ShoppingBag } from 'lucide-react';
import {
  BREADS,
  CAKES,
  PRODUCT_FILTERS,
  WHATSAPP_ORDER_URL,
  formatNaira,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './BrandIcons';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function CakeMenu({ activeFilter, onFilterChange, orderItems, onAddToOrder }) {
  const { ref: headerRef, isVisible: headerVisible } = useRevealOnScroll();
  const { ref: cakesRef, isVisible: cakesVisible } = useRevealOnScroll({ threshold: 0.05 });
  const { ref: breadsRef, isVisible: breadsVisible } = useRevealOnScroll({ threshold: 0.05 });

  const showCakes = activeFilter === 'all' || activeFilter === 'cakes';
  const showBreads = activeFilter === 'all' || activeFilter === 'breads';

  return (
    <div className="bg-warm-cream py-section-sm md:py-section-lg xl:py-[100px]">
      <div className="site-container max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-16 xl:gap-20">
        {/* Menu Filter Header */}
        <div
          ref={headerRef}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <div className="aos-heading max-w-xl xl:max-w-3xl flex flex-col gap-3">
            <span className="font-body text-label-md font-semibold text-terracotta-dark uppercase tracking-wider">
              Signature Menu
            </span>
            <h2 className="font-headline font-bold text-headline-lg-mobile md:text-headline-lg xl:text-[48px] 2xl:text-[54px] min-[1920px]:text-[56px] xl:leading-[1.12] text-deep-chocolate-brown text-balance">
              {activeFilter === 'breads'
                ? 'Our Breads'
                : activeFilter === 'cakes'
                  ? 'Our Best-Selling Cakes'
                  : 'Our Cakes & Breads'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="aos-heading flex flex-wrap items-center gap-2.5"
            style={{ '--aos-delay': '100ms' }}
          >
            {PRODUCT_FILTERS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onFilterChange(tab.id)}
                  className={`px-4 py-2 min-h-[42px] rounded-xl transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-deep-chocolate-brown text-pure-white'
                      : 'bg-soft-beige text-deep-chocolate-brown hover:bg-burnt-orange hover:text-pure-white'
                  }`}
                >
                  <span className="font-body text-[14px] leading-snug font-semibold">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cakes Grid */}
        {showCakes && (
          <section
            id="cakes"
            ref={cakesRef}
            className={`scroll-mt-24 flex flex-col gap-8 ${cakesVisible ? 'is-visible' : ''}`}
          >
            {activeFilter === 'all' && (
              <div className="aos-heading flex flex-col gap-2">
                <h3 className="font-headline font-bold text-headline-md xl:text-[34px] text-deep-chocolate-brown">
                  Our Best-Selling Cakes
                </h3>
                <p className="font-body text-body-md xl:text-[17px] 2xl:text-[18px] text-warm-muted">
                  Handcrafted celebration cakes, tiered wedding centerpieces, and gourmet cupcakes.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 xl:gap-6 2xl:gap-7 items-stretch">
              {CAKES.map((cake, index) => {
                const inCart = orderItems.some((item) => item.name === cake.name);
                return (
                  <div
                    key={cake.id}
                    className="aos-card h-full"
                    style={{ '--aos-delay': `${120 + index * 100}ms` }}
                  >
                    <article className="h-full bg-pure-white rounded-lg p-5 xl:p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-state-change ease-state-change flex flex-col justify-between gap-3 xl:gap-3.5 border border-warm-border">
                      <div className="flex flex-col gap-4">
                        <div className="rounded-md overflow-hidden bg-soft-beige">
                          <ResilientImage
                            src={cake.image}
                            alt={cake.alt}
                            fallbackLabel={cake.name}
                            className="w-full h-56 xl:h-[240px] 2xl:h-[260px] min-[1920px]:h-[280px] object-cover"
                          />
                        </div>
                        <header className="flex flex-col gap-1.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-headline font-semibold text-headline-sm xl:text-[21px] text-deep-chocolate-brown">
                              {cake.name}
                            </h3>
                            <p className="font-body font-semibold text-title-lg text-terracotta-dark tabular-nums shrink-0">
                              {formatNaira(cake.price)}
                            </p>
                          </div>
                          <p className="font-body text-body-sm xl:text-[15px] xl:leading-relaxed text-warm-muted">
                            {cake.description}
                          </p>
                        </header>
                      </div>

                      <footer>
                        <button
                          type="button"
                          onClick={() => onAddToOrder(cake)}
                          className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[42px] rounded-xl text-pure-white transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange focus-visible:ring-offset-2 whitespace-nowrap ${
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
                          <span className="font-body text-[14px] leading-snug font-semibold">
                            {inCart ? 'Added to Order' : 'Add to Order'}
                          </span>
                        </button>
                      </footer>
                    </article>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Our Breads Section */}
        {showBreads && (
          <section
            id="breads"
            ref={breadsRef}
            className={`scroll-mt-24 flex flex-col gap-8 ${breadsVisible ? 'is-visible' : ''}`}
          >
            <div className="aos-heading flex flex-col gap-2">
              <h3 className="font-headline font-bold text-headline-md xl:text-[34px] text-deep-chocolate-brown">
                Our Breads
              </h3>
              <p className="font-body text-body-md xl:text-[17px] 2xl:text-[18px] text-warm-muted">
                Soft, warm loaves baked fresh every morning in Karu—ready for your table.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 xl:gap-6 2xl:gap-7 items-stretch">
              {BREADS.map((bread, index) => (
                <div
                  key={bread.id}
                  className="aos-card h-full"
                  style={{ '--aos-delay': `${120 + index * 100}ms` }}
                >
                  <article className="h-full bg-pure-white rounded-lg p-5 xl:p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-state-change ease-state-change flex flex-col justify-between gap-3 xl:gap-3.5 border border-warm-border">
                    <div className="flex flex-col gap-4">
                      <div className="rounded-md overflow-hidden bg-soft-beige">
                        <ResilientImage
                          src={bread.image}
                          alt={bread.alt}
                          fallbackLabel={bread.name}
                          className="w-full h-56 xl:h-[240px] 2xl:h-[260px] min-[1920px]:h-[280px] object-cover"
                        />
                      </div>
                      <header className="flex flex-col gap-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-headline font-semibold text-headline-sm xl:text-[21px] text-deep-chocolate-brown">
                            {bread.name}
                          </h3>
                          <p className="font-body font-semibold text-title-lg text-terracotta-dark tabular-nums shrink-0">
                            {formatNaira(bread.price)}
                          </p>
                        </div>
                        <p className="font-body text-body-sm xl:text-[15px] xl:leading-relaxed text-warm-muted">
                          {bread.description}
                        </p>
                      </header>
                    </div>

                    <footer>
                      <a
                        href={WHATSAPP_ORDER_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[42px] rounded-xl bg-deep-chocolate-brown text-pure-white hover:bg-burnt-orange transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange focus-visible:ring-offset-2 whitespace-nowrap"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span className="font-body text-[14px] leading-snug font-semibold">
                          Order on WhatsApp
                        </span>
                      </a>
                    </footer>
                  </article>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
