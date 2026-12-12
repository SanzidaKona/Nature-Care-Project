"use client";
import { useState } from 'react';
import { MaterialIcon } from './MaterialIcon';

export function ResilientImage({
  src,
  alt,
  label,
  fallbackIcon = 'videocam',
  className = 'w-full h-full object-cover opacity-85',
}) {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-inverse-surface via-primary/40 to-inverse-surface flex flex-col items-center justify-center p-2 text-center">
        <MaterialIcon name={fallbackIcon} className="text-[22px] text-primary-fixed mb-1" />
        <span className="text-[11px] font-medium text-inverse-on-surface/85 leading-tight">{label}</span>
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
