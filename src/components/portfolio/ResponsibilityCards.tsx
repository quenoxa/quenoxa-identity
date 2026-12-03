"use client";

import React from "react";
import type { PortfolioHighlight } from "@/data/leadership";
import HoverStack, { type HoverStackCard } from "../ui/hover-stack";

interface ResponsibilityCardsProps {
  highlights: readonly [
    PortfolioHighlight,
    PortfolioHighlight,
    PortfolioHighlight,
  ];
}

const CARD_PALETTES = [
  { bg: "#FFF0F1", accent: "text-[#17191D]" },
  { bg: "#35070D", accent: "text-white" },
  { bg: "#E50924", accent: "text-white" },
] as const;

export function ResponsibilityCards({ highlights }: ResponsibilityCardsProps) {
  const cards: HoverStackCard[] = highlights.map((card, index) => {
    const palette = CARD_PALETTES[index % CARD_PALETTES.length];
    return {
      id: index + 1,
      tag: card.title,
      quote: card.description,
      bg: palette.bg,
      accent: palette.accent,
    };
  });

  return (
    <div id="responsibilities" className="w-full py-1">
      <HoverStack
        cards={cards}
        cardWidth={190}
        cardHeight={215}
        overlap={140}
        hoverLift={16}
        pushDistance={52}
        spread={10}
        rotation={5}
        accentColor="#E50924"
        showQuotes={false}
      />
    </div>
  );
}
