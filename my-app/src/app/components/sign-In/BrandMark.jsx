import { Leaf } from "lucide-react";

export function BrandMark({ size = "md" }) {
  const isSmall = size === "sm";
  return (
    <div className="flex items-center gap-2 text-primary whitespace-nowrap shrink-0">
      <div
        className={`${
          isSmall ? "w-7 h-7" : "w-8 h-8"
        } rounded-lg bg-primary-container flex items-center justify-center text-on-primary-container`}
      >
        <Leaf size={isSmall ? 16 : 18} strokeWidth={2.2} aria-hidden="true" />
      </div>
      <span className="font-display text-xl font-bold tracking-tight text-primary">
        NatureCare
      </span>
    </div>
  );
}