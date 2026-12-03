"use client";

import React from "react";
import { QRCodeSVG } from "qrcode.react";

interface IdentityQRCodeProps {
  portfolioUrl: string;
  memberName: string;
  onOpenModal: () => void;
}

export function IdentityQRCode({
  portfolioUrl,
  memberName,
  onOpenModal,
}: IdentityQRCodeProps) {
  return (
    <button
      type="button"
      onClick={onOpenModal}
      aria-label={`Open downloadable QR code for ${memberName}`}
      className="group flex flex-col items-center justify-center rounded-2xl border border-[#E5EAE6] bg-white p-4 text-center shadow-[0_4px_14px_rgba(20,22,25,0.03)] transition-all hover:border-[#6DFF33]/70 hover:shadow-md"
    >
      <div className="rounded-xl border border-[#E5EAE6] bg-white p-2.5">
        <QRCodeSVG
          value={portfolioUrl}
          size={124}
          level="H"
          bgColor="#FFFFFF"
          fgColor="#141619"
        />
      </div>

      <p className="mt-3 text-[10px] font-bold uppercase leading-tight tracking-[0.14em] text-[#141619]">
        SCAN TO VIEW
        <br />
        MY PORTFOLIO
      </p>

      <span className="mt-2 h-1 w-10 rounded-full bg-[#6DFF33] transition-all group-hover:w-14" />
    </button>
  );
}
