import { CheckCircle2 } from 'lucide-react';

export function OrderToast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-50 bg-deep-chocolate-brown text-pure-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 whitespace-nowrap max-w-[calc(100vw-2rem)]"
    >
      <CheckCircle2 className="w-5 h-5 text-soft-beige shrink-0" aria-hidden="true" />
      <span className="font-body text-label-lg font-semibold truncate">{message}</span>
    </div>
  );
}
