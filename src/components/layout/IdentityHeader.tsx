"use client";

import React, { useState } from "react";
import { Check, Download, Menu, QrCode, RotateCcw, Share2, X } from "lucide-react";

interface IdentityHeaderProps {
  onOpenQr: () => void;
  onDownloadVCard: () => void;
  onShare: () => void;
  onReplayIntro?: () => void;
}

export function QuenoxaLogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M11 4C6.582 4 3 7.582 3 12v4c0 4.418 3.582 8 8 8h2.5c2.2 0 4.2-.89 5.65-2.34L16.4 18.9A4.2 4.2 0 0 1 13.5 20H11a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h2.5a4 4 0 0 1 4 4v2.2l3.6 3.6c.26-.57.4-1.18.4-1.8v-4c0-4.418-3.582-8-8-8H11Z"
        fill="#141619"
      />
      <path
        d="M21.2 4.5L32.8 23.5H28.1L16.5 4.5H21.2Z"
        fill="#141619"
      />
      <path
        d="M32.8 4.5L21.2 23.5H16.5L28.1 4.5H32.8Z"
        fill="#6DFF33"
      />
    </svg>
  );
}

export function IdentityHeader({
  onOpenQr,
  onDownloadVCard,
  onShare,
  onReplayIntro,
}: IdentityHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5EAE6] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-[92%] max-w-[1320px] items-center justify-between gap-4">
        {/* Left: Logo + Wordmark + Separator + Label */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex items-center gap-2.5">
            <QuenoxaLogoMark className="h-6 w-8 shrink-0" />
            <span className="text-sm tracking-tight text-[#141619] sm:text-[15px]">
              <strong className="font-bold">QUENOXA</strong>{" "}
              <span className="font-normal text-[#60666D]">IDENTITY</span>
            </span>
          </div>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-[#E5EAE6] sm:inline-block"
          />

          <span className="hidden truncate text-xs font-medium text-[#60666D] sm:inline-block">
            Leadership Portfolio
          </span>
        </div>

        {/* Right: Verified Identity + ID QR + Menu */}
        <div className="relative flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-full border border-[#E5EAE6] bg-[#F7F9F7] px-3 py-1.5 text-xs font-medium text-[#141619] md:inline-flex">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#6DFF33] text-[#141619]">
              <Check className="h-2.5 w-2.5 stroke-[3]" />
            </span>
            Verified Identity
          </span>

          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141619] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2D3238]"
          >
            <QrCode className="h-3.5 w-3.5 text-[#6DFF33]" />
            ID QR
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#141619] transition-colors hover:bg-[#F7F9F7]"
            aria-label="Toggle quick actions menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-12 z-40 w-52 rounded-2xl border border-[#E5EAE6] bg-white p-1.5 shadow-lg">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenQr();
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#141619] transition-colors hover:bg-[#F7F9F7]"
              >
                <QrCode className="h-3.5 w-3.5 text-[#60666D]" />
                View &amp; Download ID QR
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onDownloadVCard();
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#141619] transition-colors hover:bg-[#F7F9F7]"
              >
                <Download className="h-3.5 w-3.5 text-[#60666D]" />
                Download vCard (.vcf)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onShare();
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#141619] transition-colors hover:bg-[#F7F9F7]"
              >
                <Share2 className="h-3.5 w-3.5 text-[#60666D]" />
                Share Portfolio Link
              </button>
              {onReplayIntro && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onReplayIntro();
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#141619] transition-colors hover:bg-[#F7F9F7]"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#60666D]" />
                  Replay Intro
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
