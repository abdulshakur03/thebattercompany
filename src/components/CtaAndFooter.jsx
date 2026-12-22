import { BRAND_LOGO_URL } from '../data/catalog';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './BrandIcons';
import { ResilientImage } from './ResilientImage';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function CtaAndFooter({ whatsappUrl, onWhatsAppCheckout }) {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <>
      <section
        id="order-cta"
        ref={ref}
        className={`bg-deep-chocolate-brown text-pure-white py-section-sm md:py-section-lg reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-4xl mx-auto px-page-margin md:px-gutter-xl text-center flex flex-col items-center gap-6">
          <span className="font-body text-label-md font-semibold text-soft-beige uppercase tracking-wider">
            Bespoke &amp; Same-Week Orders
          </span>
          <h2 className="font-headline font-bold text-display-lg-mobile md:text-headline-lg text-pure-white text-balance">
            Ready to taste happiness?
          </h2>
          <p className="font-body text-body-lg text-soft-beige max-w-prose">
            Tell us your occasion, flavor, and delivery date—we’ll bake a centerpiece worth
            celebrating.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onWhatsAppCheckout}
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-burnt-orange text-pure-white hover:bg-pure-white hover:text-deep-chocolate-brown transition-colors duration-state-change shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-beige whitespace-nowrap"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span className="font-body text-label-lg font-semibold">Order on WhatsApp</span>
          </a>
        </div>
      </section>

      <footer className="bg-deep-chocolate-brown text-warm-cream border-t border-chocolate-hover pt-14 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-chocolate-hover">
          <div className="flex flex-col gap-4">
            <a href="#home" className="inline-block w-fit bg-warm-cream px-3.5 py-2 rounded-sm">
              <ResilientImage
                src={BRAND_LOGO_URL}
                alt="theBatter logo"
                fallbackVariant="logo"
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="font-body text-body-sm text-soft-beige max-w-xs">
              Artisanal celebration cakes, wedding tiers, and gourmet cupcakes baked fresh every
              morning in Ilorin.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-body font-semibold text-title-md text-pure-white">Quick Links</h3>
            <nav className="flex flex-col gap-2" aria-label="Footer links">
              <a href="#home" className="font-body text-body-sm text-soft-beige hover:text-pure-white transition-colors">
                Home
              </a>
              <a href="#cakes" className="font-body text-body-sm text-soft-beige hover:text-pure-white transition-colors">
                Cakes
              </a>
              <a href="#why-us" className="font-body text-body-sm text-soft-beige hover:text-pure-white transition-colors">
                Why Us
              </a>
              <a href="#gallery" className="font-body text-body-sm text-soft-beige hover:text-pure-white transition-colors">
                Gallery
              </a>
              <a href="#reviews" className="font-body text-body-sm text-soft-beige hover:text-pure-white transition-colors">
                Reviews
              </a>
            </nav>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-body font-semibold text-title-md text-pure-white">
              Visit &amp; Hours
            </h3>
            <p className="font-body text-body-sm text-soft-beige">
              2 Agbonda Street, Irewolede Housing Estate, Ilorin, Kwara State
            </p>
            <p className="font-body text-body-sm text-soft-beige">
              Mon – Sat: 8:00 AM – 7:00 PM
              <br />
              Sun: 12:00 PM – 5:00 PM
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-body font-semibold text-title-md text-pure-white">
              Connect With Us
            </h3>
            <div className="flex items-center gap-3">
              <a
                href="#order-cta"
                aria-label="Instagram"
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
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onWhatsAppCheckout}
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-chocolate-hover text-pure-white hover:bg-burnt-orange transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-beige"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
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
