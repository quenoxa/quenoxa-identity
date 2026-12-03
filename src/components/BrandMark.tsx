import React from "react";

interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[#141619] text-white shadow-xs"
        aria-hidden="true"
      >
        <span className="font-mono text-xs font-bold tracking-tight">QX</span>
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#6DFF33] ring-2 ring-white" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-sm font-semibold tracking-tight text-[#141619]">
          QUENOXA{" "}
          <span className="font-normal text-[#5C6470]">IDENTITY</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#5C6470]">
            QuenoXa Global Technologies
          </span>
        )}
      </div>
    </div>
  );
}
