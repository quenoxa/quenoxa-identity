"use client";

import React from "react";
import { ArrowRight, Check, Download, Mail, Share2 } from "lucide-react";

interface PortfolioActionsProps {
  emailHref: string | null;
  onContactFallback: () => void;
  onDownloadVCard: () => void;
  onShare: () => void;
  copied: boolean;
}

export function PortfolioActions({
  emailHref,
  onContactFallback,
  onDownloadVCard,
  onShare,
  copied,
}: PortfolioActionsProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      {emailHref ? (
        <a
          href={emailHref}
          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#6DFF33] px-6 text-sm font-semibold text-[#141619] shadow-xs transition-colors hover:bg-[#5BE823]"
        >
          <Mail className="h-4 w-4" />
          Get in Touch
          <ArrowRight className="h-4 w-4" />
        </a>
      ) : (
        <button
          type="button"
          onClick={onContactFallback}
          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#6DFF33] px-6 text-sm font-semibold text-[#141619] shadow-xs transition-colors hover:bg-[#5BE823]"
        >
          <Mail className="h-4 w-4" />
          Get in Touch
          <ArrowRight className="h-4 w-4" />
        </button>
      )}

      <button
        type="button"
        onClick={onDownloadVCard}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#E5EAE6] bg-white px-5 text-sm font-semibold text-[#141619] shadow-xs transition-colors hover:bg-[#F7F9F7]"
      >
        <Download className="h-4 w-4 text-[#60666D]" />
        Download vCard
      </button>

      <button
        type="button"
        onClick={onShare}
        aria-label={copied ? "Portfolio link copied" : "Share Portfolio"}
        title={copied ? "Portfolio link copied" : "Share Portfolio"}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#E5EAE6] bg-white text-[#141619] shadow-xs transition-colors hover:bg-[#F7F9F7] sm:w-12"
      >
        {copied ? (
          <Check className="h-4 w-4 text-[#2E8B00]" />
        ) : (
          <Share2 className="h-4 w-4 text-[#141619]" />
        )}
        <span className="text-sm font-semibold sm:hidden">
          {copied ? "Link Copied" : "Share Portfolio"}
        </span>
      </button>
    </div>
  );
}
