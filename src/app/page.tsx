import React from "react";
import { QrCode, ShieldCheck, Lock } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#141619]">
      <div className="h-1 w-full bg-[#6DFF33]" />

      <header className="border-b border-[#E5E8EC] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <BrandMark />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E8EC] bg-[#F7F8F9] px-3 py-1 text-xs font-medium text-[#2D3238]">
            <span className="h-2 w-2 rounded-full bg-[#6DFF33]" />
            Corporate Portal
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#6DFF33]/20 px-3.5 py-1 text-xs font-semibold text-[#141619]">
            <ShieldCheck className="h-3.5 w-3.5" />
            QuenoXa Global Technologies
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#141619] sm:text-5xl">
            Verified Executive Identity Platform
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#5C6470] sm:text-lg">
            QUENOXA IDENTITY provides direct, QR-verified digital credentials
            for QuenoXa Global Technologies leadership. Executive portfolios are
            accessible exclusively via official corporate ID card QR codes or
            direct invitation links.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E8EC] bg-[#F7F8F9] p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#141619] text-[#6DFF33]">
              <QrCode className="h-4 w-4" />
            </div>
            <h2 className="mt-4 text-sm font-semibold text-[#141619]">
              QR-First Access
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C6470]">
              Scan any official QuenoXa leadership ID card to open the
              corresponding executive credential.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E8EC] bg-[#F7F8F9] p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#141619] text-[#6DFF33]">
              <Lock className="h-4 w-4" />
            </div>
            <h2 className="mt-4 text-sm font-semibold text-[#141619]">
              Private by Design
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C6470]">
              Individual leadership portfolios are unlisted, excluded from
              public directories, and hidden from search engines.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E8EC] bg-[#F7F8F9] p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#141619] text-[#6DFF33]">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <h2 className="mt-4 text-sm font-semibold text-[#141619]">
              Static &amp; Tamper-Free
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C6470]">
              Delivered as a high-speed static application with zero external
              databases or public profile indexing.
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#E5E8EC] bg-white py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#5C6470] sm:flex-row sm:px-6">
          <span>
            © 2026 QuenoXa Global Technologies.
          </span>
          <span className="font-mono text-[11px]">QUENOXA IDENTITY</span>
        </div>
      </footer>
    </div>
  );
}
