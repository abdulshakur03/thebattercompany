import {
  BRAND_LOGO_URL,
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  WHATSAPP_ORDER_URL,
} from '../data/catalog';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './BrandIcons';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function CtaAndFooter({ onWhatsAppCheckout }) {
  const { ref: ctaRef, isVisible: ctaVisible } = useRevealOnScroll();
  const { ref: footerRef, isVisible: footerVisible } = useRevealOnScroll({ threshold: 0.05 });

  return (
    <>
      <section
        id="order-cta"
        ref={ctaRef}
        className={`bg-deep-chocolate-brown text-pure-white py-section-sm md:py-section-lg xl:py-0 xl:grid xl:grid-cols-2 xl:items-stretch xl:min-h-[540px] ${
          ctaVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-4xl mx-auto px-page-margin md:px-gutter-xl text-center flex flex-col items-center gap-4 xl:max-w-none xl:w-full xl:mx-0 xl:justify-center xl:items-start xl:text-left xl:py-[100px] xl:px-16 2xl:px-24 min-[1920px]:px-32">
          <span className="aos-heading font-body text-label-md font-semibold text-soft-beige uppercase tracking-wider">
            Bespoke &amp; Same-Week Orders
          </span>
          <h2
            className="aos-heading font-headline font-bold text-display-lg-mobile md:text-headline-lg xl:text-[48px] 2xl:text-[54px] min-[1920px]:text-[56px] xl:leading-[1.12] text-pure-white text-balance"
            style={{ '--aos-delay': '80ms' }}
          >
            Ready to taste happiness?
          </h2>
          <p
            className="aos-heading font-body text-body-lg xl:text-[18px] xl:leading-relaxed text-soft-beige max-w-prose"
            style={{ '--aos-delay': '160ms' }}
          >
            Tell us your occasion, flavor, and delivery date—we’ll bake a centerpiece worth
            celebrating.
          </p>
          <div
            className="aos-heading hidden xl:flex xl:flex-col xl:gap-1.5 text-soft-beige/95 font-body text-[17px]"
            style={{ '--aos-delay': '200ms' }}
          >
            <p>{BUSINESS_ADDRESS}</p>
            <p>{BUSINESS_HOURS} · Phone / WhatsApp: {PHONE_DISPLAY}</p>
          </div>
          <div className="aos-card pt-1" style={{ '--aos-delay': '240ms' }}>
            <a
              href={WHATSAPP_ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onWhatsAppCheckout}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[42px] rounded-xl bg-burnt-orange text-pure-white hover:bg-pure-white hover:text-deep-chocolate-brown transition-colors duration-state-change shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-beige whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span className="font-body text-[15px] leading-snug font-semibold">
                Order on WhatsApp
              </span>
            </a>
          </div>
        </div>

        {/* Full-height bakery photo column (1280px+ only; zero white gap) */}
        <div className="hidden xl:block relative w-full h-full min-h-[540px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1547414368-ac947d00b91d?auto=format&fit=crop&w=1400&q=85"
            alt="Freshly baked caramel layer cake from theBatter"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </section>

      <footer
        ref={footerRef}
        className={`bg-deep-chocolate-brown text-warm-cream border-t border-chocolate-hover pt-14 pb-24 md:pb-12 xl:pt-[80px] xl:pb-14 ${
          footerVisible ? 'is-visible' : ''
        }`}
      >
        <div className="site-container max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 xl:gap-14 2xl:gap-16 pb-10 xl:pb-14 border-b border-chocolate-hover">
          <div className="aos-card flex flex-col gap-4" style={{ '--aos-delay': '0ms' }}>
            <a href="#home" className="inline-block w-fit bg-warm-cream px-3.5 py-2 rounded-sm">
              <img
                src={BRAND_LOGO_URL}
                alt="theBatter logo"
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="font-body text-body-sm text-soft-beige max-w-xs">
              Cakes &amp; Breads baked fresh daily in Karu.
            </p>
          </div>

          <div className="aos-card flex flex-col gap-3" style={{ '--aos-delay': '100ms' }}>
            <h3 className="font-body font-semibold text-title-md text-pure-white">Quick Links</h3>
            <nav className="flex flex-col gap-2" aria-label="Footer links">
              <a
                href="#home"
                className="font-body text-body-sm text-soft-beige hover:text-pure-white transition-colors"
              >
                Home
              </a>
              <a
                href="#cakes"
                className="font-body text-body-sm text-soft-beige hover:text-pure-white transition-colors"
              >
                Cakes
              </a>
              <a
                href="#breads"
                className="font-body text-body-sm text-soft-beige hover:text-pure-white transition-colors"
              >
                Breads
              </a>
              <a
                href="#why-us"
                className="font-body text-body-sm text-soft-beige hover:text-pure-white transition-colors"
              >
                Why Us
              </a>
              <a
                href="#gallery"
                className="font-body text-body-sm text-soft-beige hover:text-pure-white transition-colors"
              >
                Gallery
              </a>
              <a
                href="#reviews"
                className="font-body text-body-sm text-soft-beige hover:text-pure-white transition-colors"
              >
                Reviews
              </a>
            </nav>
          </div>

          <div className="aos-card flex flex-col gap-3" style={{ '--aos-delay': '200ms' }}>
            <h3 className="font-body font-semibold text-title-md text-pure-white">
              Visit &amp; Hours
            </h3>
            <p className="font-body text-body-sm text-soft-beige">{BUSINESS_ADDRESS}</p>
            <p className="font-body text-body-sm text-soft-beige">{BUSINESS_HOURS}</p>
            <p className="font-body text-body-sm text-soft-beige tabular-nums">
              Phone / WhatsApp:{' '}
              <a
                href={WHATSAPP_ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-pure-white transition-colors"
              >
                {PHONE_DISPLAY}
              </a>
            </p>
          </div>

          <div className="aos-card flex flex-col gap-3" style={{ '--aos-delay': '300ms' }}>
            <h3 className="font-body font-semibold text-title-md text-pure-white">
              Connect With Us
            </h3>
            <div className="flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
                className="w-10 h-10 rounded-full bg-chocolate-hover text-pure-white hover:bg-burnt-orange transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-beige"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href="#order-cta"
                aria-label="TikTok"
                className="w-10 h-10 rounded-full bg-chocolate-hover text-pure-white hover:bg-burnt-orange transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-beige"
              >
                <TikTokIcon className="w-5 h-5" />
              </a>
              <a
                href={WHATSAPP_ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onWhatsAppCheckout}
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-chocolate-hover text-pure-white hover:bg-burnt-orange transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-beige"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-soft-beige hover:text-pure-white transition-colors"
            >
              {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>

        <div className="site-container max-w-7xl mx-auto px-page-margin md:px-gutter-xl pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-sm text-soft-beige">
            © 2026 theBatter. All rights reserved.
          </p>
          <p className="font-body text-body-sm text-soft-beige">
            Crafted with warm butter &amp; love.
          </p>
        </div>
      </footer>
    </>
  );
}
