"use client";
export function MaterialIcon({ name, className = 'text-[20px]', filled = false }) {
  return (
    <span
      className={`material-symbols-outlined inline-flex items-center justify-center leading-none ${
        filled ? 'material-symbols-filled' : ''
      } ${className}`}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
