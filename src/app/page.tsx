import React from "react";
import { QrCode, ShieldCheck, Lock } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ColdEmailCrowdHero, type Reach } from "@/components/ui/cold-email-crowd-hero";

const IDENTITY_SIGNALS: Reach[] = [
  {
    tag: "QR Scan",
    tc: "route",
    signal: "Official Leadership ID Card scanned",
    lab: "QX-ID · Verified",
    line: "Validating executive credential —",
    rtag: "Authentic",
    rc: "route",
    reply: "QuenoXa Global Technologies · Active",
  },
  {
    tag: "Private",
    tc: "caution",
    signal: "Unlisted executive portfolio access",
    lab: "Access · Direct",
    line: "Direct QR & invitation link only —",
    rtag: "Secured",
    rc: "plain",
    reply: "Excluded from public directories",
  },
  {
    tag: "Static",
    tc: "route",
    signal: "Tamper-free static credential delivery",
    lab: "Edge · Instant",
    line: "Zero external database exposure —",
    rtag: "Verified",
    rc: "route",
    reply: "Fast, static & search-hidden",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f5f9f4] text-[#37352f]">
      <ColdEmailCrowdHero
        brand="QuenoXa Identity"
        kicker="QuenoXa Global Technologies"
        navContent={
          <>
            <BrandMark />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cfe4d8] bg-white/80 px-3 py-1 text-xs font-medium text-[#37352f] backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#2e7d5b]" />
              Corporate Portal
            </span>
          </>
        }
        headline={
          <>
            <span className="ph p1">
              <span className="w">Verified</span>{" "}
              <span className="w">Executive</span>
            </span>{" "}
            <span className="w">Identity</span>{" "}
            <span className="ph p2">
              <em>
                <span className="w">Platform.</span>
              </em>
            </span>
          </>
        }
        lead="QUENOXA IDENTITY provides direct, QR-verified digital credentials for QuenoXa Global Technologies leadership. Executive portfolios are accessible exclusively via official corporate ID card QR codes or direct invitation links."
        ctaContent={
          <a className="btn pri" href="#platform-pillars">
            Explore Platform Architecture
          </a>
        }
        data={IDENTITY_SIGNALS}
      />

      <section
        id="platform-pillars"
        className="border-t border-[#cfe4d8] bg-white/80 py-16 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#cfe4d8] bg-[#f5f9f4] p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2e7d5b] text-white">
                <QrCode className="h-4 w-4" />
              </div>
              <h2 className="mt-4 text-sm font-semibold text-[#37352f]">
                QR-First Access
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6b6a65]">
                Scan any official QuenoXa leadership ID card to open the
                corresponding executive credential.
              </p>
            </div>

            <div className="rounded-2xl border border-[#cfe4d8] bg-[#f5f9f4] p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2e7d5b] text-white">
                <Lock className="h-4 w-4" />
              </div>
              <h2 className="mt-4 text-sm font-semibold text-[#37352f]">
                Private by Design
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6b6a65]">
                Individual leadership portfolios are unlisted, excluded from
                public directories, and hidden from search engines.
              </p>
            </div>

            <div className="rounded-2xl border border-[#cfe4d8] bg-[#f5f9f4] p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2e7d5b] text-white">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <h2 className="mt-4 text-sm font-semibold text-[#37352f]">
                Static &amp; Tamper-Free
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6b6a65]">
                Delivered as a high-speed static application with zero external
                databases or public profile indexing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#cfe4d8] bg-[#f5f9f4] py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#6b6a65] sm:flex-row sm:px-6">
          <span>© 2026 QuenoXa Global Technologies.</span>
          <span className="font-mono text-[11px]">QUENOXA IDENTITY</span>
        </div>
      </footer>
    </div>
  );
}
