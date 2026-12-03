"use client";

import React from "react";
import { ArrowRight, Mail } from "lucide-react";

interface ExecutiveActionsProps {
  emailHref: string | null;
  onContactFallback: () => void;
}

export function ExecutiveActions({
  emailHref,
  onContactFallback,
}: ExecutiveActionsProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      {emailHref ? (
        <a
          href={emailHref}
          className="inline-flex h-11 items-center justify-center gap-2.5 rounded-full bg-[#E50924] px-6 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#A90D20]"
        >
          <Mail className="h-4 w-4" />
          Get in Touch
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      ) : (
        <button
          type="button"
          onClick={onContactFallback}
          className="inline-flex h-11 items-center justify-center gap-2.5 rounded-full bg-[#E50924] px-6 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#A90D20]"
        >
          <Mail className="h-4 w-4" />
          Get in Touch
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
