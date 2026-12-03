"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, QrCode } from "lucide-react";
import type { LeadershipMember } from "@/data/leadership";

interface IdentityQRPanelProps {
  member: LeadershipMember;
}

function InstagramMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0"
    >
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5.5"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4.2" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="17.3" cy="6.7" r="1.2" fill="#6DFF33" />
    </svg>
  );
}

export function IdentityQRPanel({ member }: IdentityQRPanelProps) {
  const prefersReduced = useReducedMotion();
  const instagram = member.instagram;
  const qrImageUrl = instagram?.qrImageUrl ?? null;
  const username = instagram?.username ?? null;
  const profileUrl = instagram?.profileUrl ?? null;
  const qrPlaceholder =
    instagram?.qrPlaceholder ??
    "[Placeholder — Official Instagram QR Pending]";

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group rounded-2xl bg-gradient-to-br from-[#35070D] via-[#7A0918] to-[#C80A21] p-4 text-white shadow-[0_14px_32px_rgba(53,7,13,0.24)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(53,7,13,0.3)] sm:p-5"
    >
      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:text-left">
        {/* LEFT SIDE: White QR Container */}
        <div
          className={`shrink-0 overflow-hidden rounded-xl bg-white shadow-sm transition-all group-hover:ring-2 group-hover:ring-[#6DFF33]/75 ${
            qrImageUrl ? "p-0" : "p-2.5"
          }`}
        >
          {qrImageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={qrImageUrl}
              alt={`${member.name} Instagram QR Code`}
              className="block h-32 w-32 object-contain sm:h-28 sm:w-28"
            />
          ) : (
            <div
              role="img"
              aria-label={qrPlaceholder}
              className="flex h-32 w-32 flex-col items-center justify-center rounded-lg border border-dashed border-[#D0D5DD] bg-[#F5F6F7] p-2.5 text-center sm:h-28 sm:w-28"
            >
              <QrCode className="h-6 w-6 text-[#171717]" />
              <span className="mt-1.5 text-[9px] font-bold uppercase tracking-wider text-[#171717]">
                QR Pending
              </span>
              <span className="mt-0.5 text-[8px] leading-tight text-[#656A72]">
                Instagram QR
              </span>
            </div>
          )}
        </div>

        {/* RIGHT SIDE: Social Media Connect Content */}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-col items-center gap-1.5 sm:items-start">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/85">
                SOCIAL MEDIA CONNECT
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-widest text-white/60">
                · QUENOXA
              </span>
            </div>
            <span
              aria-hidden="true"
              className="block h-0.5 w-8 rounded-full bg-[#6DFF33] transition-all group-hover:w-12"
            />
          </div>

          <h3 className="text-base font-extrabold tracking-tight text-white">
            SCAN TO CONNECT.
          </h3>

          <p className="text-[11px] leading-relaxed text-white/80">
            Follow my journey, explore updates, discover projects and stay
            connected.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-0.5 sm:justify-start">
            <InstagramMark />
            <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-white">
              INSTAGRAM PROFILE
            </span>
            {username && (
              <span className="truncate font-mono text-[10px] font-semibold text-white/80">
                {username}
              </span>
            )}
          </div>

          {profileUrl ? (
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#6DFF33] transition-colors hover:text-white"
            >
              SCAN TO FOLLOW ON INSTAGRAM
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ) : (
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white">
              SCAN TO FOLLOW ON INSTAGRAM
            </p>
          )}

          <p className="font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-white/70">
            OPEN CAMERA · SCAN QR · CONNECT
          </p>
        </div>
      </div>
    </motion.div>
  );
}
