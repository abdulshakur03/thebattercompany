import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#cakes', label: 'Cakes', filter: 'all' },
  { href: '#breads', label: 'Breads', filter: 'all' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
];

export function Navbar({ orderCount, onOpenCart, onResetFilterForAnchor }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (link) => {
    if (link.filter && onResetFilterForAnchor) {
      onResetFilterForAnchor(link.filter);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-warm-cream border-b border-warm-border">
      <div className="site-container max-w-7xl mx-auto px-page-margin md:px-gutter-xl h-20 xl:h-[88px] flex items-center justify-between gap-4">
        <a
          href="#home"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange rounded-sm"
          aria-label="theBatter Home"
        >
          <img
            src="/assets/aistudio/thebatter-06.jpg_7af7520b.jpeg"
            alt="theBatter logo"
            className="h-9 sm:h-10 md:h-11 w-auto object-contain"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleLinkClick(link)}
              className="font-body text-label-lg font-semibold text-deep-chocolate-brown hover:text-terracotta-dark transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-soft-beige text-deep-chocolate-brown hover:bg-burnt-orange hover:text-pure-white transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange whitespace-nowrap shrink-0"
            aria-label={`View current order items (${orderCount})`}
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="font-body text-label-md font-semibold tabular-nums">
              {orderCount}
            </span>
          </button>

          <a
            href="#order-cta"
            className="hidden md:inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[42px] rounded-xl bg-deep-chocolate-brown text-pure-white hover:bg-burnt-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change shadow-sm whitespace-nowrap shrink-0"
          >
            <span className="font-body text-[14px] leading-snug font-semibold">Order Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-soft-beige text-deep-chocolate-brown hover:bg-burnt-orange hover:text-pure-white transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-pure-white border-t border-warm-border px-page-margin py-6"
        >
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link)}
                className="font-body text-title-md font-semibold text-deep-chocolate-brown hover:text-terracotta-dark py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#order-cta"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[42px] rounded-xl bg-deep-chocolate-brown text-pure-white hover:bg-burnt-orange transition-colors duration-state-change mt-1"
            >
              <span className="font-body text-[14px] leading-snug font-semibold">Order Now</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
