"use client";

import React from "react";
import { motion } from "framer-motion";
import type { LeadershipMember } from "@/data/leadership";

interface ExecutiveIntroductionProps {
  member: LeadershipMember;
}

export function ExecutiveIntroduction({ member }: ExecutiveIntroductionProps) {
  const nameParts = member.name.trim().split(/\s+/);
  const firstPart = nameParts.length > 1 ? nameParts.slice(0, -1).join(" ") : "";
  const lastPart = nameParts[nameParts.length - 1] ?? member.name;

  const renderHeadline = (text: string) => {
    const idx = text.indexOf("QUENOXA");
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <span className="text-[#E50924]">QUENOXA</span>
        {text.slice(idx + "QUENOXA".length)}
      </>
    );
  };

  return (
    <motion.div
      id="about"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="space-y-4"
    >
      {/* Portfolio Insight label */}
      <div className="flex items-center gap-2.5">
        <span className="h-0.5 w-7 bg-[#E50924]" aria-hidden="true" />
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#17191D]">
          Portfolio Insight
        </span>
      </div>

      {/* Large Executive Name */}
      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight text-[#17191D] sm:text-5xl lg:text-[46px] lg:leading-[1.05]">
          {firstPart ? (
            <>
              {firstPart} <span className="text-[#E50924]">{lastPart}</span>
            </>
          ) : (
            lastPart
          )}
        </h1>

        {/* Official Designation Pill */}
        <div className="inline-flex items-center rounded-lg border border-[#E50924]/55 bg-white px-4 py-1 text-sm font-bold text-[#17191D] shadow-[0_2px_10px_rgba(229,9,36,0.06)]">
          <span>
            {member.designationPrefix}{" "}
            <span className="text-[#E50924]">
              {member.designationHighlight}
            </span>
          </span>
        </div>
      </div>

      {/* Tagline */}
      <p className="text-base font-bold italic tracking-tight text-[#17191D] sm:text-lg">
        {renderHeadline(member.headline)}
      </p>

      {/* Biography with thin crimson vertical accent */}
      <div className="space-y-2 border-l-2 border-[#E50924] pl-3.5">
        {member.biography.map((paragraph, idx) => (
          <p
            key={idx}
            className="text-xs leading-relaxed text-[#656A72] sm:text-[13.5px]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </motion.div>
  );
}
