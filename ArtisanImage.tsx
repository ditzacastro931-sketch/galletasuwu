import { useState } from 'react';

interface ArtisanImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  isLogo?: boolean;
}

export function ArtisanImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  isLogo = false,
}: ArtisanImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (isLogo) {
      return (
        <div
          className="h-8 w-8 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0"
          aria-label={alt}
        >
          <span className="material-symbols-outlined text-[18px]">bakery_dining</span>
        </div>
      );
    }

    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-surface-container to-surface-container-high flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-2xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center mb-2">
          <span className="material-symbols-outlined text-[26px]">cookie</span>
        </div>
        <span className="font-display text-base font-medium text-primary">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
