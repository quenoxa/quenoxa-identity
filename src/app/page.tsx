import React from "react";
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
    <div className="min-h-screen bg-[#f5f9f4] text-[#37352f]">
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
        ctaContent={null}
        showBeacon={false}
        data={IDENTITY_SIGNALS}
      />
    </div>
  );
}
