"use client";
import { useEffect, useState } from "react";

export const SmartImage = ({
  src,
  alt,
  className = "",
  fallbackIcon = "eco",
  fallbackLabel,
  fallbackSrc = "",
}) => {
  const [currentSrc, setCurrentSrc] = useState(src || "");
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setCurrentSrc(src || "");
    setFailed(!src);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    if (process.env.NODE_ENV !== "production" && currentSrc) {
      console.warn("[SmartImage] Failed to load:", currentSrc);
    }
    setFailed(true);
  };

  if (failed || !currentSrc) {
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
      src={currentSrc}
      alt={alt}
      onError={handleError}
      className={className}
      loading="eager"
      decoding="async"
    />
  );
};
