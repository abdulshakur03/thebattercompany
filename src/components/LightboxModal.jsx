import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export function LightboxModal({ selectedIndex, onClose, onNavigate }) {
  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onNavigate((selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowRight') {
        onNavigate((selectedIndex + 1) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, onClose, onNavigate]);

  if (selectedIndex === null) return null;

  const item = GALLERY_ITEMS[selectedIndex];
  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-caption"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-chocolate-deep/85 flex items-center justify-center p-4"
    >
      <div className="relative max-w-2xl w-full bg-pure-white rounded-xl overflow-hidden shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery preview"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-pure-white text-deep-chocolate-brown hover:bg-burnt-orange hover:text-pure-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() =>
            onNavigate((selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
          }
          aria-label="Previous gallery photo"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-pure-white/95 text-deep-chocolate-brown hover:bg-burnt-orange hover:text-pure-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate((selectedIndex + 1) % GALLERY_ITEMS.length)}
          aria-label="Next gallery photo"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-pure-white/95 text-deep-chocolate-brown hover:bg-burnt-orange hover:text-pure-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>

        <ResilientImage
          src={item.image}
          alt={item.caption}
          fallbackLabel={item.label}
          className="w-full max-h-[75vh] object-cover"
        />

        <div className="p-4 bg-pure-white flex items-center justify-between gap-4">
          <p
            id="lightbox-caption"
            className="font-body font-semibold text-title-md text-deep-chocolate-brown"
          >
            {item.caption}
          </p>
          <span className="font-body text-body-sm text-warm-muted tabular-nums shrink-0">
            {selectedIndex + 1} / {GALLERY_ITEMS.length}
          </span>
        </div>
      </div>
    </div>
  );
}
