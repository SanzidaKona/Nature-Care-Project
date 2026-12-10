import React, { useState } from 'react';

export const SafeImage = ({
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
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary-fixed/40 via-surface-container to-surface-container-high text-primary ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-[28px] opacity-80">{fallbackIcon}</span>
        {fallbackLabel && (
          <span className="text-[11px] font-semibold mt-1 px-2 text-center truncate max-w-full">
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
      className={className}
      onError={() => setFailed(true)}
    />
  );
};