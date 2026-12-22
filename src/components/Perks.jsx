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
      className={`bg-pure-white py-section-sm md:py-section-lg xl:py-[100px] ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="site-container max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
        <div className="aos-heading max-w-2xl xl:max-w-3xl mb-12 xl:mb-14 flex flex-col gap-3">
          <span className="font-body text-label-md font-semibold text-terracotta-dark uppercase tracking-wider">
            Why Choose theBatter
          </span>
          <h2 className="font-headline font-bold text-headline-lg-mobile md:text-headline-lg xl:text-[48px] 2xl:text-[54px] min-[1920px]:text-[56px] xl:leading-[1.12] text-deep-chocolate-brown text-balance">
            Crafted With Patience, Butter &amp; Pride
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-7 items-stretch">
          {PERKS.map((perk, index) => {
            const Icon = perk.icon;
            return (
              <div
                key={perk.title}
                className="aos-card h-full"
                style={{ '--aos-delay': `${120 + index * 100}ms` }}
              >
                <article className="h-full bg-soft-beige rounded-lg p-6 xl:p-8 2xl:p-9 xl:min-h-[290px] shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-state-change ease-state-change flex flex-col gap-4 xl:gap-5">
                  <div className="w-12 h-12 xl:w-14 xl:h-14 rounded-md bg-pure-white text-burnt-orange flex items-center justify-center shadow-sm shrink-0">
                    <Icon className="w-6 h-6 xl:w-7 xl:h-7" aria-hidden="true" />
                  </div>
                  <header className="flex flex-col gap-1">
                    <h3 className="font-headline font-semibold text-headline-sm xl:text-[24px] xl:leading-[1.25] text-deep-chocolate-brown">
                      {perk.title}
                    </h3>
                  </header>
                  <p className="font-body text-body-md xl:text-[17px] 2xl:text-[18px] xl:leading-relaxed text-warm-ink">
                    {perk.description}
                  </p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
