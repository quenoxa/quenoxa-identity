"use client";

import React, { useState } from "react";
import type { LeadershipMember } from "@/data/leadership";
import { ExecutiveHeader } from "./layout/ExecutiveHeader";
import { ExecutivePortraitPanel } from "./portfolio/ExecutivePortraitPanel";
import { ExecutiveIntroduction } from "./portfolio/ExecutiveIntroduction";
import { ResponsibilityCards } from "./portfolio/ResponsibilityCards";
import { ExecutiveActions } from "./portfolio/ExecutiveActions";
import { ConnectionPanel } from "./portfolio/ConnectionPanel";
import { IdentityQRPanel } from "./portfolio/IdentityQRPanel";
import { QrCardModal } from "./QrCardModal";
import MoltenInkTemplate from "./ui/molten-ink-template";
import WavingPortfolioLanding from "./ui/waving-portfolio-landing";

interface PortfolioViewProps {
  member: LeadershipMember;
  portfolioUrl: string;
}

export function PortfolioView({ member, portfolioUrl }: PortfolioViewProps) {
  const [qrOpen, setQrOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [fadeIntro, setFadeIntro] = useState(false);

  const emailLink = member.socialLinks.find((item) => item.key === "email");

  return (
    <div
      id="portfolio-top"
      className="flex min-h-screen flex-col overflow-x-hidden bg-white text-[#17191D]"
    >
      {showIntro && (
        <div
          className={`fixed inset-0 z-50 transition-opacity duration-500 ${
            fadeIntro ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <WavingPortfolioLanding
            name={member.name}
            roles={[member.designation, member.organization]}
            greeting="Welcome!"
            onIntroComplete={() => {
              setFadeIntro(true);
              window.setTimeout(() => setShowIntro(false), 500);
            }}
          />
        </div>
      )}

      <ExecutiveHeader />

      {/* Asymmetric 3-Column Split Layout (28% / 43% / 29% on desktop) */}
      <main className="flex flex-1 flex-col lg:grid lg:grid-cols-[28%_72%]">
        {/* LEFT PANEL (~28%): Full-height Dark Burgundy Portrait Panel */}
        <ExecutivePortraitPanel member={member} />

        {/* CENTER (~43%) + RIGHT (~29%) + BOTTOM INFO STRIP */}
        <div className="flex flex-col justify-between bg-white px-5 py-7 sm:px-8 lg:px-8 lg:py-8">
          <div className="grid grid-cols-1 gap-7 xl:grid-cols-[43fr_29fr] xl:gap-8">
            {/* CENTER PANEL (~43%): Introduction + 3 Responsibility Cards + Actions */}
            <div className="flex min-w-0 flex-col justify-between space-y-6">
              <ExecutiveIntroduction member={member} />
              <ResponsibilityCards highlights={member.highlights} />
              <ExecutiveActions
                emailHref={emailLink?.href ?? null}
                onContactFallback={() => setQrOpen(true)}
              />
            </div>

            {/* RIGHT PANEL (~29%): Company + Connect with Me + Social Media Connect QR */}
            <div className="flex min-w-0 flex-col justify-between space-y-5">
              <ConnectionPanel member={member} />
              <IdentityQRPanel member={member} />
            </div>
          </div>
        </div>
      </main>

      {/* Second Page Section — Molten Ink Template (does not interfere with the primary split-layout section) */}
      <section aria-label="Interactive Executive Showcase">
        <MoltenInkTemplate
          name={member.name}
          script={member.designationHighlight}
          tagline={member.headline}
          manifesto={[
            member.name + " — " + member.designation,
            member.organization,
            member.leadershipFocus,
            member.contributions[0] ?? member.headline,
          ]}
          email={
            emailLink?.href
              ? emailLink.href.replace(/^mailto:/i, "")
              : `${member.slug}@quenoxa.com`
          }
          signoff={member.name}
          skipLoader
        />
      </section>

      <QrCardModal
        isOpen={qrOpen}
        onClose={() => setQrOpen(false)}
        member={member}
        portfolioUrl={portfolioUrl}
      />
    </div>
  );
}
