import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const STEPS = [
  {
    number: 1,
    title: '1. Pick Your Cake',
    description:
      'Browse our signature flavors or choose a custom tiered design for your birthday, wedding, or dinner party.',
    badgeClass: 'bg-deep-chocolate-brown text-pure-white',
  },
  {
    number: 2,
    title: '2. Customize & Order on WhatsApp',
    description:
      'Send us your size, inscription note, and delivery date directly on WhatsApp—our bakers confirm within minutes.',
    badgeClass: 'bg-burnt-orange text-pure-white',
  },
  {
    number: 3,
    title: '3. We Bake & Deliver',
    description:
      'We bake your cake fresh that morning and deliver it chilled to your doorstep, ready to steal the show.',
    badgeClass: 'bg-deep-chocolate-brown text-pure-white',
  },
];

export function HowItWorks() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      ref={ref}
      className={`bg-soft-beige py-section-sm md:py-section-lg xl:py-[100px] ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="site-container max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
        <div className="aos-heading text-center max-w-2xl xl:max-w-3xl mx-auto mb-12 xl:mb-14 flex flex-col gap-3">
          <span className="font-body text-label-md font-semibold text-terracotta-dark uppercase tracking-wider">
            Simple Ordering
          </span>
          <h2 className="font-headline font-bold text-headline-lg-mobile md:text-headline-lg xl:text-[48px] 2xl:text-[54px] min-[1920px]:text-[56px] xl:leading-[1.12] text-deep-chocolate-brown text-balance">
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-8 items-stretch">
          {STEPS.map((step, index) => (
            <div
              key={step.number}
              className="aos-card h-full bg-pure-white rounded-lg p-8 xl:p-10 2xl:p-12 xl:min-h-[300px] shadow-sm flex flex-col items-start gap-4 xl:gap-5"
              style={{ '--aos-delay': `${120 + index * 100}ms` }}
            >
              <div
                className={`w-12 h-12 xl:w-14 xl:h-14 rounded-full flex items-center justify-center font-headline font-bold text-title-lg xl:text-[22px] tabular-nums ${step.badgeClass}`}
              >
                {step.number}
              </div>
              <h3 className="font-headline font-semibold text-headline-sm xl:text-[24px] xl:leading-[1.25] text-deep-chocolate-brown">
                {step.title}
              </h3>
              <p className="font-body text-body-md xl:text-[17px] 2xl:text-[18px] xl:leading-relaxed text-warm-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
