"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion, type Variants } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Globe,
  Mail,
} from "lucide-react";
import type {
  LeadershipMember,
  PortfolioSocialLink,
} from "@/data/leadership";

export interface GlassmorphismPortfolioBlockProps {
  member: LeadershipMember;
  portfolioUrl: string;
  onOpenQr?: () => void;
}

const SOCIAL_ICON_MAP: Record<PortfolioSocialLink["key"], LucideIcon> = {
  linkedin: Briefcase,
  github: Code2,
  website: Globe,
  email: Mail,
};

const listVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
    },
  },
};

export function GlassmorphismPortfolioBlock({
  member,
  onOpenQr,
}: GlassmorphismPortfolioBlockProps) {
  return (
    <section className="relative min-h-[calc(100vh-8rem)] overflow-hidden px-4 py-12 sm:px-6 lg:py-20">
      {/* Subtle ambient background glows for frosted glass depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#6DFF33]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-[#141619]/[0.05] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl border border-[#141619]/10 bg-white/55 p-6 shadow-[0_24px_80px_rgba(20,22,25,0.06)] backdrop-blur-2xl sm:p-8 md:p-12"
        >
          {/* Glass gradient overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#141619]/[0.03] via-transparent to-[#6DFF33]/[0.04]" />

          <div className="relative grid gap-12 lg:grid-cols-2">
            {/* Left column - Main content */}
            <div className="min-w-0 space-y-8">
              <Badge
                variant="outline"
                className="inline-flex items-center gap-2 rounded-full border-[#141619]/15 bg-white/65 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-[#2D3238] backdrop-blur transition-colors hover:bg-white/85"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#6DFF33]" />
                Portfolio Insight
              </Badge>

              <div className="space-y-4">
                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                  className="text-2xl font-semibold tracking-tight text-[#141619] md:text-3xl"
                >
                  {member.name}, {member.designation}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.14 }}
                  className="max-w-xl text-base leading-relaxed text-[#2D3238]/80"
                >
                  {member.biography[0]}
                </motion.p>
              </div>

              {/* Highlights grid */}
              <div className="grid gap-4 sm:grid-cols-1">
                {member.highlights.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + 0.08 * index }}
                    whileHover={{ y: -4 }}
                    className="group relative overflow-hidden rounded-2xl border border-[#141619]/10 bg-white/65 p-5 backdrop-blur transition-all hover:border-[#6DFF33]/60 hover:shadow-lg"
                  >
                    <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#6DFF33]/[0.07] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#141619]/45">
                        {item.title}
                      </p>
                      <p className="text-sm leading-relaxed text-[#2D3238]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.28 }}
                className="grid grid-cols-1 gap-4"
              >
                {onOpenQr && (
                  <Button
                    type="button"
                    size="lg"
                    onClick={onOpenQr}
                    className="h-12 w-full gap-2 rounded-full bg-[#141619] px-8 text-sm uppercase tracking-[0.25em] text-white transition-all hover:bg-[#2D3238] hover:shadow-lg sm:w-auto"
                  >
                    Official ID QR
                    <ArrowUpRight className="h-4 w-4 text-[#6DFF33]" />
                  </Button>
                )}
              </motion.div>
            </div>

            {/* Right column - Profile card */}
            <div className="relative min-w-0">
              <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-gradient-to-b from-[#6DFF33]/20 via-transparent to-transparent blur-3xl" />
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#141619]/10 bg-white/65 p-6 backdrop-blur-xl sm:p-8">
                <div className="flex flex-col items-center text-center">
                  {/* Avatar with glow */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45 }}
                    className="relative mb-6"
                  >
                    <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6DFF33]/25 blur-2xl" />
                    {member.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={member.photoUrl}
                        alt={member.name}
                        className="relative h-32 w-32 rounded-full border border-[#141619]/15 object-cover shadow-[0_25px_60px_rgba(15,23,42,0.25)]"
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label={member.photoPlaceholder}
                        className="relative flex h-32 w-32 flex-col items-center justify-center rounded-full border border-[#141619]/15 bg-white/90 shadow-[0_25px_60px_rgba(15,23,42,0.16)]"
                      >
                        <span className="text-3xl font-semibold tracking-tight text-[#141619]">
                          {member.initials}
                        </span>
                        <span className="mt-1 rounded-full bg-[#6DFF33]/25 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#141619]">
                          Photo Pending
                        </span>
                      </div>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.16 }}
                    className="space-y-1"
                  >
                    <h2 className="text-2xl font-semibold tracking-tight text-[#141619]">
                      {member.name}
                    </h2>
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#2D3238]/55">
                      {member.designation}
                    </p>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.22 }}
                    className="mt-4 max-w-sm text-sm leading-relaxed text-[#2D3238]/80"
                  >
                    {member.headline}
                  </motion.p>
                </div>

                {/* Social links */}
                <motion.div
                  variants={listVariants}
                  initial="hidden"
                  animate="visible"
                  className="mt-8 flex flex-col gap-3"
                >
                  {member.socialLinks.map((social) => {
                    const Icon = SOCIAL_ICON_MAP[social.key];
                    const isExternal =
                      social.href !== null && !social.href.startsWith("mailto:");

                    const inner = (
                      <>
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#141619]/10 bg-white/80 text-[#141619]/80 shadow-[0_10px_30px_rgba(15,23,42,0.12)] transition-all group-hover:shadow-[0_10px_30px_rgba(15,23,42,0.2)]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#141619]">
                              {social.label}
                            </p>
                            <p className="truncate text-xs text-[#2D3238]/65">
                              {social.handle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#141619]/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141619]/75" />
                      </>
                    );

                    if (social.href) {
                      return (
                        <motion.a
                          key={social.key}
                          variants={itemVariants}
                          href={social.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          className="group flex items-center justify-between gap-3 rounded-2xl border border-[#141619]/10 bg-white/75 px-4 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-[#6DFF33]/60 hover:bg-white/95 hover:shadow-md"
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.985 }}
                        >
                          {inner}
                        </motion.a>
                      );
                    }

                    return (
                      <motion.div
                        key={social.key}
                        variants={itemVariants}
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-[#141619]/10 bg-white/75 px-4 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-[#141619]/20 hover:bg-white/90 hover:shadow-md"
                        whileHover={{ scale: 1.01 }}
                      >
                        {inner}
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
