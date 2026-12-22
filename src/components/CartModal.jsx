import { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { formatNaira } from '../data/catalog';

export function CartModal({
  isOpen,
  items,
  deliveryDetails,
  whatsappUrl,
  onClose,
  onUpdateQty,
  onUpdateInscription,
  onUpdateDeliveryDetails,
  onCheckout,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalCost = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-chocolate-deep/80 flex items-center justify-center p-4"
    >
      <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-pure-white rounded-xl shadow-2xl border border-warm-border p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4 border-b border-warm-border pb-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-burnt-orange shrink-0" aria-hidden="true" />
            <h2
              id="cart-modal-title"
              className="font-headline font-semibold text-headline-sm text-deep-chocolate-brown"
            >
              Your Cake Order
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="w-9 h-9 rounded-full bg-soft-beige text-deep-chocolate-brown hover:bg-burnt-orange hover:text-pure-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {items.length === 0 ? (
            <p className="font-body text-body-md text-warm-muted text-center py-6">
              Your cake box is empty. Pick a cake from Best Sellers to get started.
            </p>
          ) : (
            items.map((item, idx) => (
              <div
                key={item.name}
                className="flex flex-col gap-2.5 bg-soft-beige rounded-lg px-4 py-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="font-body font-semibold text-title-md text-deep-chocolate-brown">
                      {item.name}
                    </span>
                    <span className="font-body text-body-sm font-medium text-terracotta-dark tabular-nums">
                      {formatNaira(item.price * item.qty)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(idx, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="w-8 h-8 rounded-full bg-pure-white text-deep-chocolate-brown hover:bg-burnt-orange hover:text-pure-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span className="font-body text-label-lg font-semibold text-deep-chocolate-brown tabular-nums w-5 text-center">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(idx, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="w-8 h-8 rounded-full bg-pure-white text-deep-chocolate-brown hover:bg-burnt-orange hover:text-pure-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <input
                  type="text"
                  value={item.inscription}
                  onChange={(e) => onUpdateInscription(idx, e.target.value)}
                  aria-label={`Cake inscription for ${item.name}`}
                  placeholder={`Cake inscription for ${item.name} (optional)`}
                  className="w-full px-3 py-2 rounded-sm bg-pure-white border border-warm-outline font-body text-body-sm text-warm-ink placeholder:text-warm-muted focus:outline-none focus:border-burnt-orange"
                />
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-warm-border pt-4 flex flex-col gap-4">
            <div className="flex flex-col gap-3">
              <p className="font-body text-label-md font-semibold text-warm-muted">
                Contact &amp; Delivery Details (Optional)
              </p>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="cart-customer-name"
                  className="font-body text-label-md font-semibold text-deep-chocolate-brown"
                >
                  Customer Name
                </label>
                <input
                  id="cart-customer-name"
                  type="text"
                  value={deliveryDetails.customerName}
                  onChange={(e) => onUpdateDeliveryDetails({ customerName: e.target.value })}
                  placeholder="e.g. Amina Bello"
                  className="w-full px-3.5 py-2.5 rounded-sm bg-warm-cream border border-warm-outline font-body text-body-sm text-warm-ink placeholder:text-warm-muted focus:outline-none focus:border-burnt-orange"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="cart-phone"
                    className="font-body text-label-md font-semibold text-deep-chocolate-brown"
                  >
                    Phone Number
                  </label>
                  <input
                    id="cart-phone"
                    type="tel"
                    value={deliveryDetails.phone}
                    onChange={(e) => onUpdateDeliveryDetails({ phone: e.target.value })}
                    placeholder="e.g. 0910 000 4757"
                    className="w-full px-3.5 py-2.5 rounded-sm bg-warm-cream border border-warm-outline font-body text-body-sm text-warm-ink placeholder:text-warm-muted focus:outline-none focus:border-burnt-orange"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="cart-email"
                    className="font-body text-label-md font-semibold text-deep-chocolate-brown"
                  >
                    Email
                  </label>
                  <input
                    id="cart-email"
                    type="email"
                    value={deliveryDetails.email}
                    onChange={(e) => onUpdateDeliveryDetails({ email: e.target.value })}
                    placeholder="e.g. amina@example.com"
                    className="w-full px-3.5 py-2.5 rounded-sm bg-warm-cream border border-warm-outline font-body text-body-sm text-warm-ink placeholder:text-warm-muted focus:outline-none focus:border-burnt-orange"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="cart-address"
                  className="font-body text-label-md font-semibold text-deep-chocolate-brown"
                >
                  Delivery Address
                </label>
                <input
                  id="cart-address"
                  type="text"
                  value={deliveryDetails.address}
                  onChange={(e) => onUpdateDeliveryDetails({ address: e.target.value })}
                  placeholder="e.g. Oyibo Crescent, Zamani Estate, Karu"
                  className="w-full px-3.5 py-2.5 rounded-sm bg-warm-cream border border-warm-outline font-body text-body-sm text-warm-ink placeholder:text-warm-muted focus:outline-none focus:border-burnt-orange"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="cart-delivery-date"
                  className="font-body text-label-md font-semibold text-deep-chocolate-brown"
                >
                  Delivery Date
                </label>
                <input
                  id="cart-delivery-date"
                  type="date"
                  value={deliveryDetails.deliveryDate}
                  onChange={(e) => onUpdateDeliveryDetails({ deliveryDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-sm bg-warm-cream border border-warm-outline font-body text-body-sm text-warm-ink focus:outline-none focus:border-burnt-orange"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="font-body font-semibold text-title-md text-warm-muted">Total</span>
              <span className="font-body font-semibold text-title-lg text-deep-chocolate-brown tabular-nums">
                {formatNaira(totalCost)}
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onCheckout}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-deep-chocolate-brown text-pure-white hover:bg-burnt-orange transition-colors duration-state-change shadow-md whitespace-nowrap"
            >
              <span className="font-body text-label-lg font-semibold">Order on WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
