"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Globe, Mail, Share2 } from "lucide-react";
import {
  COMPANY_CONTEXT,
  type LeadershipMember,
  type PortfolioSocialLink,
} from "@/data/leadership";

interface ConnectionPanelProps {
  member: LeadershipMember;
}

const LEFT_ACCENT_BY_KEY: Record<PortfolioSocialLink["key"], string> = {
  linkedin: "border-l-[#0A66C2]",
  github: "border-l-[#17191D]",
  website: "border-l-[#E50924]",
  email: "border-l-[#E50924]",
};

function LinkedInIcon() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0A66C2] text-xs font-extrabold tracking-tight text-white">
      in
    </span>
  );
}

function GitHubIcon() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#17191D] text-white">
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
        />
      </svg>
    </span>
  );
}

function PlatformIcon({ socialKey }: { socialKey: PortfolioSocialLink["key"] }) {
  switch (socialKey) {
    case "linkedin":
      return <LinkedInIcon />;
    case "github":
      return <GitHubIcon />;
    case "website":
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E50924]/20 bg-[#FFF0F1] text-[#E50924]">
          <Globe className="h-4 w-4" />
        </span>
      );
    case "email":
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E50924]/20 bg-[#FFF0F1] text-[#E50924]">
          <Mail className="h-4 w-4" />
        </span>
      );
  }
}

export function ConnectionPanel({ member }: ConnectionPanelProps) {
  const prefersReduced = useReducedMotion();
  const [hubActive, setHubActive] = useState(false);

  return (
    <div id="connect" className="space-y-5">
      {/* Top Company Branding */}
      <div className="space-y-1.5 border-b border-[#E7E7E9] pb-4">
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-0.5 text-lg font-black leading-none text-[#E50924]"
          >
            /
          </span>
          <div className="leading-tight">
            <p className="text-sm font-extrabold tracking-tight text-[#17191D]">
              QUENOXA
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#17191D]">
              GLOBAL TECHNOLOGIES
            </p>
          </div>
        </div>
        <p className="text-[11px] font-medium text-[#656A72]">
          {COMPANY_CONTEXT.shortServices}
        </p>
      </div>

      {/* Pure White Connect with Me Section */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="rounded-2xl border border-[#E7E7E9] bg-white p-5 shadow-[0_6px_24px_rgba(23,25,29,0.04)] sm:p-6"
      >
        {/* Centered Heading */}
        <div className="flex flex-col items-center text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#656A72]">
            <span className="text-[#E50924]">/</span> CONNECT WITH ME
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#17191D]">
            Connect with <span className="text-[#E50924]">Me</span>
          </h2>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#656A72]">
            Let&apos;s collaborate, build and create something impactful
            together.
          </p>
          <span
            aria-hidden="true"
            className="mt-2.5 block h-0.5 w-14 rounded-full bg-[#E50924]"
          />
        </div>

        {/* Central Connection Hub + 2x2 Contact Cards */}
        <div className="relative mt-6">
          {/* Curved Connecting Lines & Glowing Nodes */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 140"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Curved lines from hub center (180,70) to each of the 4 cards */}
            <path
              d="M 180 70 C 160 70, 152 29, 130 29"
              fill="none"
              stroke="#E50924"
              strokeOpacity="0.24"
              strokeWidth="1.25"
            />
            <path
              d="M 180 70 C 200 70, 208 29, 230 29"
              fill="none"
              stroke="#E50924"
              strokeOpacity="0.24"
              strokeWidth="1.25"
            />
            <path
              d="M 180 70 C 160 70, 152 111, 130 111"
              fill="none"
              stroke="#E50924"
              strokeOpacity="0.24"
              strokeWidth="1.25"
            />
            <path
              d="M 180 70 C 200 70, 208 111, 230 111"
              fill="none"
              stroke="#E50924"
              strokeOpacity="0.24"
              strokeWidth="1.25"
            />
            {/* Small glowing connection nodes above & below hub */}
            <circle cx="180" cy="18" r="2.75" fill="#E50924" opacity="0.85" />
            <circle cx="180" cy="122" r="2.75" fill="#E50924" opacity="0.85" />
          </svg>

          {/* Central Crimson Connection Hub */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <div className="relative flex h-11 w-11 items-center justify-center sm:h-12 sm:w-12">
              {/* Soft outer glow (responds on card hover) */}
              <motion.span
                aria-hidden="true"
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        scale: hubActive ? 1.25 : [1, 1.14, 1],
                        opacity: hubActive ? 0.55 : [0.32, 0.16, 0.32],
                      }
                }
                transition={{
                  duration: hubActive ? 0.25 : 3.2,
                  repeat: hubActive ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 rounded-full bg-[#E50924]/35 blur-md"
              />
              {/* Subtle rotating outer ring */}
              <motion.span
                aria-hidden="true"
                animate={prefersReduced ? undefined : { rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-1.5 rounded-full border border-dashed border-[#E50924]/45"
              />
              {/* Inner subtle ring */}
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-[#E50924]/30"
              />
              {/* Hub Core */}
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#520610] via-[#A90D20] to-[#E50924] text-white shadow-[0_8px_22px_rgba(229,9,36,0.38)] sm:h-10 sm:w-10">
                <Share2 className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* 2x2 Symbol-Only Contact Cards */}
          <div className="relative z-10 grid grid-cols-2 gap-x-16 gap-y-4 sm:gap-x-[72px] sm:gap-y-5">
            {member.socialLinks.map((social, index) => {
              const leftAccent = LEFT_ACCENT_BY_KEY[social.key];
              const isExternal =
                social.href !== null && !social.href.startsWith("mailto:");

              const cardBody = (
                <>
                  <motion.div
                    whileHover={prefersReduced ? undefined : { scale: 1.08 }}
                    transition={{ duration: 0.2 }}
                  >
                    <PlatformIcon socialKey={social.key} />
                  </motion.div>

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E7E7E9] bg-[#F6F6F7]/70 text-[#17191D] transition-all group-hover:border-[#E50924]/40 group-hover:bg-[#FFF0F1] group-hover:text-[#E50924]">
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </>
              );

              if (social.href) {
                return (
                  <motion.a
                    key={social.key}
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={social.label}
                    title={social.label}
                    onMouseEnter={() => setHubActive(true)}
                    onMouseLeave={() => setHubActive(false)}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: 0.06 * index }}
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    className={`group flex items-center justify-between gap-2 rounded-2xl border border-[#E7E7E9] border-l-[3px] ${leftAccent} bg-white px-3.5 py-3 shadow-[0_6px_18px_rgba(23,25,29,0.06)] transition-all hover:border-[#E50924] hover:shadow-[0_10px_24px_rgba(229,9,36,0.12)]`}
                  >
                    {cardBody}
                  </motion.a>
                );
              }

              return (
                <motion.div
                  key={social.key}
                  aria-label={social.label}
                  title={social.label}
                  onMouseEnter={() => setHubActive(true)}
                  onMouseLeave={() => setHubActive(false)}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.06 * index }}
                  className={`group flex items-center justify-between gap-2 rounded-2xl border border-[#E7E7E9] border-l-[3px] ${leftAccent} bg-white px-3.5 py-3 shadow-[0_4px_14px_rgba(23,25,29,0.04)]`}
                >
                  {cardBody}
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
