import { useState } from 'react';

export const SafeImage = ({
  src,
  alt,
  className = '',
  fallbackIcon = 'eco',
  fallbackText,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary-fixed/50 via-surface-container to-secondary-fixed/40 text-primary select-none ${className}`}
      >
        {fallbackText ? (
          <span className="font-display font-bold text-xs tracking-tight text-primary">
            {fallbackText}
          </span>
        ) : (
          <span className="material-symbols-outlined text-[22px] text-primary/80">
            {fallbackIcon}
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
