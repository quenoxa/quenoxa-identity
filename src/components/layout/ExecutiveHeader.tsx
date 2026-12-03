"use client";

import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export function ExecutiveHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#190306] lg:bg-white">
      <div className="flex h-16 w-full items-stretch">
        {/* Left Brand Zone — full burgundy on mobile, 28% on desktop */}
        <div className="flex shrink-0 items-center gap-3 bg-[#190306] px-5 text-white lg:w-[28%] lg:px-7">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center rounded-md bg-white px-2 py-1 shadow-sm">
              <Image
                src="/images/quenoxa-logo.png"
                alt="QuenoXa Global Technologies"
                width={140}
                height={42}
                priority
                className="h-7 w-auto object-contain"
              />
            </div>
            <span className="h-4 w-px bg-white/25" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.16em] text-[#E50924]">
              IDENTITY
            </span>
          </div>
        </div>

        {/* Right Zone — burgundy on mobile/tablet, white on desktop */}
        <div className="relative flex flex-1 items-center justify-end bg-[#190306] px-4 sm:px-6 lg:bg-white lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white sm:inline-flex lg:border-[#E7E7E9] lg:bg-[#F6F6F7] lg:text-[#17191D]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#E50924] text-white">
                <Check className="h-2.5 w-2.5 stroke-[3]" />
              </span>
              Verified Identity
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
