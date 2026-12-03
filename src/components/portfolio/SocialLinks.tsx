"use client";

import React from "react";
import { ArrowUpRight, Briefcase, Code2, Globe, Mail } from "lucide-react";
import type { PortfolioSocialLink } from "@/data/leadership";

interface SocialLinksProps {
  links: readonly [
    PortfolioSocialLink,
    PortfolioSocialLink,
    PortfolioSocialLink,
    PortfolioSocialLink,
  ];
}

const ICON_MAP = {
  linkedin: Briefcase,
  github: Code2,
  website: Globe,
  email: Mail,
} as const;

export function SocialLinks({ links }: SocialLinksProps) {
  return (
    <div className="flex flex-col gap-2.5">
      {links.map((social) => {
        const Icon = ICON_MAP[social.key];
        const isExternal =
          social.href !== null && !social.href.startsWith("mailto:");

        const content = (
          <>
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5EAE6] bg-[#F7F9F7] text-[#141619] transition-colors group-hover:border-[#6DFF33]/60 group-hover:bg-[#F0FFE8]">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#141619]">
                  {social.label}
                </p>
                <p className="truncate text-[11px] text-[#60666D]">
                  {social.handle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#60666D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141619]" />
          </>
        );

        if (social.href) {
          return (
            <a
              key={social.key}
              href={social.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="group flex items-center justify-between gap-2 rounded-2xl border border-[#E5EAE6] bg-white px-3.5 py-2.5 shadow-[0_4px_14px_rgba(20,22,25,0.03)] transition-all hover:border-[#6DFF33]/60 hover:shadow-sm"
            >
              {content}
            </a>
          );
        }

        return (
          <div
            key={social.key}
            className="group flex items-center justify-between gap-2 rounded-2xl border border-[#E5EAE6] bg-white/90 px-3.5 py-2.5 shadow-[0_4px_14px_rgba(20,22,25,0.02)]"
          >
            {content}
          </div>
        );
      })}
    </div>
  );
}
