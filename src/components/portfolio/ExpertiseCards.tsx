"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Layers, Megaphone, Settings, TrendingUp } from "lucide-react";
import type { PortfolioHighlight } from "@/data/leadership";

interface ExpertiseCardsProps {
  highlights: readonly [
    PortfolioHighlight,
    PortfolioHighlight,
    PortfolioHighlight,
  ];
}

const ICON_MAP = {
  settings: Settings,
  layers: Layers,
  chart: TrendingUp,
  megaphone: Megaphone,
  compass: Compass,
} as const;

export function ExpertiseCards({ highlights }: ExpertiseCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {highlights.map((card, index) => {
        const Icon = ICON_MAP[card.iconKey];
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 * (index + 1) }}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-[#E5EAE6] bg-white p-5 shadow-[0_6px_24px_rgba(20,22,25,0.03)] transition-colors hover:border-[#6DFF33]/60"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#6DFF33]/35 bg-[#F0FFE8] text-[#141619]">
              <Icon className="h-4 w-4 text-[#2E8B00]" />
            </div>
            <h2 className="mt-4 text-[15px] font-bold leading-snug text-[#141619]">
              {card.title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#60666D]">
              {card.description}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
