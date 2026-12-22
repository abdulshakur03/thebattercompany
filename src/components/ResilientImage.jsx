import { useState } from 'react';
import { CakeSlice } from 'lucide-react';

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackVariant = 'card',
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (fallbackVariant === 'logo') {
      return (
        <span className="font-headline text-2xl font-bold tracking-tight text-deep-chocolate-brown whitespace-nowrap">
          theBatter
        </span>
      );
    }

    if (fallbackVariant === 'avatar') {
      const initials = (fallbackLabel || alt)
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      return (
        <div
          className={`flex items-center justify-center bg-soft-beige text-deep-chocolate-brown font-headline font-bold text-xl ${className}`}
          aria-label={alt}
        >
          {initials}
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-soft-beige via-warm-cream to-terracotta-tint text-deep-chocolate-brown p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <CakeSlice className="w-8 h-8 text-burnt-orange" aria-hidden="true" />
        <span className="font-headline text-sm font-semibold">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
