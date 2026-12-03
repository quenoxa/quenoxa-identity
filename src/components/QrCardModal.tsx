"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import QRCode from "qrcode";
import { Check, Copy, Download, QrCode, X } from "lucide-react";
import type { LeadershipMember } from "@/data/leadership";

interface QrCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: LeadershipMember;
  portfolioUrl: string;
}

export function QrCardModal({
  isOpen,
  onClose,
  member,
  portfolioUrl,
}: QrCardModalProps) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState<"svg" | "png" | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolioUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const triggerDownload = (href: string, filename: string) => {
    const link = document.createElement("a");
    link.href = href;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadSvg = async () => {
    setDownloading("svg");
    try {
      const svgString = await QRCode.toString(portfolioUrl, {
        type: "svg",
        errorCorrectionLevel: "H",
        margin: 2,
        color: {
          dark: "#141619",
          light: "#FFFFFF",
        },
      });
      const blob = new Blob([svgString], {
        type: "image/svg+xml;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      triggerDownload(url, `quenoxa-${member.slug}-id-qr.svg`);
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadPng = async () => {
    setDownloading("png");
    try {
      const dataUrl = await QRCode.toDataURL(portfolioUrl, {
        width: 1200,
        errorCorrectionLevel: "H",
        margin: 2,
        color: {
          dark: "#141619",
          light: "#FFFFFF",
        },
      });
      triggerDownload(dataUrl, `quenoxa-${member.slug}-id-qr-1200px.png`);
    } finally {
      setDownloading(null);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#141619]/60 p-4 backdrop-blur-xs sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
        >
          <motion.div
            className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E5E8EC] bg-white shadow-2xl"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E5E8EC] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0F1] text-[#E50924]">
                  <QrCode className="h-4 w-4" />
                </span>
                <div>
                  <h2
                    id="qr-modal-title"
                    className="text-sm font-semibold text-[#141619]"
                  >
                    Official ID Card QR
                  </h2>
                  <p className="text-xs text-[#5C6470]">
                    {member.name} • {member.idCode}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-[#5C6470] transition-colors hover:bg-[#F7F8F9] hover:text-[#141619]"
                aria-label="Close QR modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col items-center px-6 py-6">
              <div className="rounded-2xl border border-[#E5E8EC] bg-white p-4 shadow-xs">
                <QRCodeSVG
                  value={portfolioUrl}
                  size={200}
                  level="H"
                  bgColor="#FFFFFF"
                  fgColor="#141619"
                />
              </div>

              <p className="mt-4 text-center text-xs font-medium text-[#2D3238]">
                High-correction (Level H) vector &amp; 1200×1200px print assets
              </p>

              <div className="mt-3 flex w-full items-center justify-between gap-2 rounded-xl border border-[#E5E8EC] bg-[#F7F8F9] px-3 py-2">
                <span className="truncate font-mono text-xs text-[#2D3238]">
                  {portfolioUrl}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-[#141619] ring-1 ring-[#E5E8EC] transition-colors hover:bg-[#F7F8F9]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1E7A00]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 grid w-full grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  disabled={downloading !== null}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 py-2.5 text-xs font-semibold text-[#141619] transition-colors hover:bg-[#F7F8F9] disabled:opacity-60"
                >
                  <Download className="h-3.5 w-3.5" />
                  {downloading === "svg" ? "Exporting..." : "Download SVG"}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={downloading !== null}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E50924] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#A90D20] disabled:opacity-60"
                >
                  <Download className="h-3.5 w-3.5" />
                  {downloading === "png" ? "Exporting..." : "High-Res PNG"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
