"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { LeadershipMember } from "@/data/leadership";
import { SocialLinks } from "./SocialLinks";
import { IdentityQRCode } from "./IdentityQRCode";

interface ExecutiveProfileCardProps {
  member: LeadershipMember;
  portfolioUrl: string;
  onOpenQr: () => void;
}

export function ExecutiveProfileCard({
  member,
  portfolioUrl,
  onOpenQr,
}: ExecutiveProfileCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
      className="relative overflow-hidden rounded-[32px] border border-[#E5EAE6] bg-white/85 p-6 shadow-[0_24px_70px_rgba(20,22,25,0.07)] backdrop-blur-xl sm:p-8"
    >
      {/* Very subtle green corner gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#F0FFE8]/70 via-white/40 to-[#F0FFE8]/60"
      />

      <div className="relative space-y-6">
        {/* TOP: Corporate Mark + Optional Executive Portrait */}
        {member.photoUrl ? (
          <div className="relative flex flex-col items-center justify-center sm:flex-row sm:items-start sm:justify-center">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-2 h-36 w-36 rounded-[32px] bg-[#6DFF33]/25 sm:h-40 sm:w-40"
              />
              <div className="relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-[28px] border-2 border-white bg-[#F7F9F7] shadow-[0_14px_34px_rgba(20,22,25,0.12)] sm:h-40 sm:w-40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.photoUrl}
                  alt={member.name}
                  className="h-full w-full scale-[1.12] object-cover object-top"
                />
              </div>

              <span
                title="Verified QuenoXa Executive"
                className="absolute -bottom-1.5 -right-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#6DFF33] text-[#141619] ring-4 ring-white shadow-sm"
              >
                <Check className="h-4 w-4 stroke-[3]" />
              </span>
            </div>

            <div className="mt-4 text-center sm:absolute sm:right-0 sm:top-2 sm:mt-0 sm:text-left">
              <p className="text-2xl font-extrabold tracking-tight text-[#141619]/12">
                QX
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-[#60666D]">
                QUENOXA
                <br />
                GLOBAL
                <br />
                TECHNOLOGIES
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between border-b border-[#E5EAE6] pb-4">
            <div className="flex items-center gap-2.5">
              <span className="text-xl font-extrabold tracking-tight text-[#141619]/20">
                QX
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#60666D]">
                QUENOXA GLOBAL TECHNOLOGIES
              </span>
            </div>
            <span
              title="Verified QuenoXa Executive"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#6DFF33] text-[#141619]"
            >
              <Check className="h-3.5 w-3.5 stroke-[3]" />
            </span>
          </div>
        )}

        {/* MIDDLE: Executive Name & Minimal Green Outline Badge */}
        <div className="flex flex-col items-center text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#141619]">
            {member.name}
          </h2>
          <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#6DFF33]/60 bg-[#F0FFE8]/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141619]">
            <span className="h-1.5 w-1.5 rotate-45 bg-[#6DFF33]" />
            {member.designation}
          </div>
        </div>

        {/* BOTTOM: Social Links (Left) + QR Identity (Right) */}
        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-[1.4fr_1fr]">
          <SocialLinks links={member.socialLinks} />
          <IdentityQRCode
            portfolioUrl={portfolioUrl}
            memberName={member.name}
            onOpenModal={onOpenQr}
          />
        </div>
      </div>
    </motion.div>
  );
}
