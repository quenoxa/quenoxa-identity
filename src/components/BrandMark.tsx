import React from "react";

interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <div className="inline-flex items-center select-none">
      <img
        src="/images/quenoxa-brand-logo.png"
        alt="QuenoXa Global Technologies"
        className={`w-auto object-contain mix-blend-multiply ${
          compact ? "h-7" : "h-9 sm:h-10"
        }`}
        draggable={false}
      />
    </div>
  );
}
