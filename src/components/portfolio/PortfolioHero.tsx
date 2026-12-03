"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import type { LeadershipMember } from "@/data/leadership";

interface PortfolioHeroProps {
  member: LeadershipMember;
}

export function PortfolioHero({ member }: PortfolioHeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="space-y-5"
    >
      {/* Portfolio Insight Badge */}
      <div className="inline-flex items-center gap-2 rounded-full border border-[#6DFF33]/40 bg-[#F0FFE8] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141619]">
        <Layers className="h-3.5 w-3.5 text-[#38A800]" />
        Portfolio Insight
      </div>

      {/* Executive Name, Designation & Headline */}
      <div className="space-y-1.5">
        <h1 className="text-4xl font-extrabold tracking-tight text-[#141619] sm:text-5xl lg:text-[52px] lg:leading-[1.06]">
          {member.name}
        </h1>
        <p className="text-2xl font-medium tracking-tight text-[#141619] sm:text-3xl">
          {member.designationPrefix}{" "}
          <span className="font-bold text-[#6DFF33]">
            {member.designationHighlight}
          </span>
        </p>
        <p className="pt-1 text-sm font-semibold text-[#141619]/85 sm:text-base">
          {member.headline}
        </p>
      </div>

      {/* Biography with thin green vertical accent */}
      <div className="max-w-[560px] space-y-2.5 border-l-[3px] border-[#6DFF33] pl-4">
        {member.biography.map((paragraph, idx) => (
          <p
            key={idx}
            className="text-sm leading-relaxed text-[#60666D] sm:text-[15px]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </motion.div>
  );
}
