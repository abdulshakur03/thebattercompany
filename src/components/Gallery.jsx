import { GALLERY_ITEMS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function Gallery({ onSelectImage }) {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="gallery"
      ref={ref}
      className={`bg-pure-white py-section-sm md:py-section-lg ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
        <div className="aos-heading max-w-2xl mb-10 flex flex-col gap-3">
          <span className="font-body text-label-md font-semibold text-terracotta-dark uppercase tracking-wider">
            From Our Kitchen
          </span>
          <h2 className="font-headline font-bold text-headline-lg-mobile md:text-headline-lg text-deep-chocolate-brown text-balance">
            Celebrations We’ve Sweetened
          </h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectImage(index)}
              style={{ '--aos-delay': `${120 + index * 100}ms` }}
              className="aos-zoom group relative block w-full overflow-hidden rounded-lg bg-soft-beige break-inside-avoid cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange focus-visible:ring-offset-2"
            >
              <ResilientImage
                src={item.image}
                alt={item.alt}
                fallbackLabel={item.label}
                className="w-full h-auto object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-deep-chocolate-brown/85 text-pure-white px-4 py-3 translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-state-change">
                <p className="font-body text-label-lg font-semibold">{item.label}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
