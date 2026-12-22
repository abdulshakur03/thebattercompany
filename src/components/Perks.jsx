import { Flame, Leaf, Palette, Truck } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const PERKS = [
  {
    title: '100% Freshly Baked Daily',
    description:
      'Never frozen. Every sponge is mixed and baked the morning of your celebration for a cloud-soft crumb.',
    icon: Flame,
  },
  {
    title: 'Custom Designs Made For You',
    description:
      'Tailored tiers, bespoke palette finishes, and custom inscriptions designed around your event theme.',
    icon: Palette,
  },
  {
    title: 'Fast Delivery',
    description:
      'Chilled, careful doorstep delivery across Karu so your cakes and breads arrive fresh and right on time.',
    icon: Truck,
  },
  {
    title: 'Premium Ingredients Only',
    description:
      'Pure Belgian cocoa, farm-fresh eggs, Madagascar vanilla pods, and real dairy cream—zero shortcuts.',
    icon: Leaf,
  },
];

export function Perks() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="why-us"
      ref={ref}
      className={`bg-pure-white py-section-sm md:py-section-lg ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
        <div className="aos-heading max-w-2xl mb-12 flex flex-col gap-3">
          <span className="font-body text-label-md font-semibold text-terracotta-dark uppercase tracking-wider">
            Why Choose theBatter
          </span>
          <h2 className="font-headline font-bold text-headline-lg-mobile md:text-headline-lg text-deep-chocolate-brown text-balance">
            Crafted With Patience, Butter &amp; Pride
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PERKS.map((perk, index) => {
            const Icon = perk.icon;
            return (
              <div
                key={perk.title}
                className="aos-card h-full"
                style={{ '--aos-delay': `${120 + index * 100}ms` }}
              >
                <article className="h-full bg-soft-beige rounded-lg p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-state-change ease-state-change flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-md bg-pure-white text-burnt-orange flex items-center justify-center shadow-sm shrink-0">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <header className="flex flex-col gap-1">
                    <h3 className="font-headline font-semibold text-headline-sm text-deep-chocolate-brown">
                      {perk.title}
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-warm-ink">{perk.description}</p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
