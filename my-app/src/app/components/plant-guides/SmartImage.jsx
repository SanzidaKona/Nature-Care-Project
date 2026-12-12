"use client";
import { useState } from 'react';

export const SmartImage = ({
  src,
  alt,
  className = '',
  fallbackIcon = 'eco',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-primary-fixed/30 to-surface-container text-primary p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-[36px] text-primary/80 mb-1">
          {fallbackIcon}
        </span>
        {fallbackLabel && (
          <span className="font-display text-xs font-semibold text-on-surface-variant max-w-[180px] truncate">
            {fallbackLabel}
          </span>
        )}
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
      loading="lazy"
    />
  );
};
