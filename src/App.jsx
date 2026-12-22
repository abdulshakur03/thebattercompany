import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { WHATSAPP_ORDER_URL, buildWhatsAppOrderUrl } from './data/catalog';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Perks } from './components/Perks';
import { CakeMenu } from './components/CakeMenu';
import { Gallery } from './components/Gallery';
import { HowItWorks } from './components/HowItWorks';
import { Testimonials } from './components/Testimonials';
import { CtaAndFooter } from './components/CtaAndFooter';
import { CartModal } from './components/CartModal';
import { LightboxModal } from './components/LightboxModal';
import { OrderToast } from './components/OrderToast';
import { WhatsAppIcon } from './components/BrandIcons';

const STORAGE_KEY_ITEMS = 'thebatter_order_items_v1';
const STORAGE_KEY_DETAILS = 'thebatter_delivery_details_v1';

const EMPTY_DETAILS = {
  customerName: '',
  phone: '',
  email: '',
  address: '',
  deliveryDate: '',
};

function readInitialItems() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_ITEMS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readInitialDetails() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_DETAILS);
    if (!raw) return EMPTY_DETAILS;
    return { ...EMPTY_DETAILS, ...JSON.parse(raw) };
  } catch {
    return EMPTY_DETAILS;
  }
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [orderItems, setOrderItems] = useState(readInitialItems);
  const [deliveryDetails, setDeliveryDetails] = useState(readInitialDetails);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(orderItems));
    } catch {
      // ignore storage quota errors
    }
  }, [orderItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_DETAILS, JSON.stringify(deliveryDetails));
    } catch {
      // ignore storage quota errors
    }
  }, [deliveryDetails]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message, durationMs = 2600) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, durationMs);
  }, []);

  const orderCount = useMemo(
    () => orderItems.reduce((sum, item) => sum + item.qty, 0),
    [orderItems]
  );

  const cartWhatsappUrl = useMemo(
    () => buildWhatsAppOrderUrl(orderItems, deliveryDetails),
    [orderItems, deliveryDetails]
  );

  const handleAddToOrder = useCallback(
    (cake) => {
      const exists = orderItems.some((item) => item.name === cake.name);
      if (!exists) {
        setOrderItems((prev) => [
          ...prev,
          { name: cake.name, price: cake.price, qty: 1, inscription: '' },
        ]);
        showToast(`${cake.name} added to your order`);
      } else {
        showToast(`${cake.name} is already in your order`);
      }
    },
    [orderItems, showToast]
  );

  const handleUpdateQty = useCallback((index, delta) => {
    setOrderItems((prev) => {
      const next = [...prev];
      const current = next[index];
      if (!current) return prev;
      const updatedQty = current.qty + delta;
      if (updatedQty <= 0) {
        next.splice(index, 1);
      } else {
        next[index] = { ...current, qty: updatedQty };
      }
      return next;
    });
  }, []);

  const handleUpdateInscription = useCallback((index, value) => {
    setOrderItems((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, inscription: value } : item))
    );
  }, []);

  const handleUpdateDeliveryDetails = useCallback((patch) => {
    setDeliveryDetails((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleWhatsAppCheckout = useCallback(() => {
    if (orderItems.length === 0) return;
    window.setTimeout(() => {
      setOrderItems([]);
      setDeliveryDetails(EMPTY_DETAILS);
      setIsCartOpen(false);
      showToast('Order forwarded to WhatsApp! Your cake box is now empty.', 3200);
    }, 150);
  }, [orderItems.length, showToast]);

  return (
    <div className="min-h-screen flex flex-col pb-24 md:pb-0">
      <Navbar
        orderCount={orderCount}
        onOpenCart={() => setIsCartOpen(true)}
        onResetFilterForAnchor={(filter) => setActiveFilter(filter)}
      />

      <main className="flex-1">
        <Hero />
        <Perks />
        <CakeMenu
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          orderItems={orderItems}
          onAddToOrder={handleAddToOrder}
        />
        <Gallery onSelectImage={setLightboxIndex} />
        <HowItWorks />
        <Testimonials />
        <CtaAndFooter onWhatsAppCheckout={handleWhatsAppCheckout} />
      </main>

      {/* Sticky mobile bottom order bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-pure-white border-t border-warm-border px-page-margin py-2.5 flex items-center justify-between gap-3 shadow-lg">
        <a
          href="#cakes"
          onClick={() => setActiveFilter('all')}
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[42px] rounded-xl bg-deep-chocolate-brown text-pure-white hover:bg-burnt-orange transition-colors"
        >
          <span className="font-body text-[14px] leading-snug font-semibold">Order Now</span>
        </a>
      </div>

      {/* Floating WhatsApp action button */}
      <a
        href={WHATSAPP_ORDER_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with theBatter on WhatsApp"
        className="fixed bottom-20 md:bottom-6 right-5 z-40 w-14 h-14 rounded-full bg-burnt-orange text-pure-white hover:bg-deep-chocolate-brown shadow-xl flex items-center justify-center transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>

      <LightboxModal
        selectedIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      <CartModal
        isOpen={isCartOpen}
        items={orderItems}
        deliveryDetails={deliveryDetails}
        whatsappUrl={cartWhatsappUrl}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onUpdateInscription={handleUpdateInscription}
        onUpdateDeliveryDetails={handleUpdateDeliveryDetails}
        onCheckout={handleWhatsAppCheckout}
      />

      <OrderToast message={toastMessage} />
    </div>
  );
}
