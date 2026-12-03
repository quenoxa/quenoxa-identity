"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import type { LeadershipMember } from "@/data/leadership";

interface ExecutivePortraitPanelProps {
  member: LeadershipMember;
}

export function ExecutivePortraitPanel({ member }: ExecutivePortraitPanelProps) {
  useEffect(() => {
    const id = "qx-signature-font";
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap";
    document.head.appendChild(link);
  }, []);

  return (
    <aside className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#190306] via-[#35070D] to-[#590914] text-white lg:min-h-full">
      {/* Subtle crimson geometric ribbons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-24 h-64 w-64 rotate-12 bg-gradient-to-tr from-[#E50924]/25 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-1/3 h-56 w-20 -skew-x-12 bg-gradient-to-b from-[#E50924]/25 via-[#E50924]/5 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-30 hidden h-full w-10 bg-white lg:block"
        style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
      />

      {/* Top Organization Label */}
      <div className="relative z-10 px-6 pt-7 sm:px-8">
        <div className="flex items-start gap-2.5 border-l-2 border-[#E50924] pl-3">
          <p className="text-[11px] font-semibold uppercase leading-relaxed tracking-[0.2em] text-white/90">
            QUENOXA
            <br />
            GLOBAL
            <br />
            TECHNOLOGIES
          </p>
        </div>
      </div>

      {/* Executive Portrait */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative z-10 flex flex-1 items-start justify-center px-2"
      >
        {member.photoUrl ? (
          member.isCutout ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={member.photoUrl}
              alt={member.name}
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 72%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, #000 72%, transparent 100%)",
              }}
              className="max-h-[480px] w-auto origin-top -translate-y-6 scale-115 object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)] lg:max-h-[600px] lg:-translate-y-10 lg:scale-[1.22]"
            />
          ) : (
            <div className="mb-12 w-full max-w-[260px] overflow-hidden rounded-2xl border border-white/15 bg-black/20 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={member.photoUrl}
                alt={member.name}
                className="h-[320px] w-full scale-[1.11] object-cover object-top"
              />
            </div>
          )
        ) : (
          <div className="mb-16 flex h-56 w-56 flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-center backdrop-blur-sm">
            <span className="text-5xl font-extrabold tracking-tight text-white">
              {member.initials}
            </span>
            <span className="mt-2 rounded-full border border-[#E50924]/60 bg-[#E50924]/15 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90">
              Portrait Pending
            </span>
          </div>
        )}
      </motion.div>

      {/* Bottom Signature & Designation — sits directly over the blended portrait area */}
      <div className="relative z-20 bg-gradient-to-t from-[#190306] via-[#190306]/85 to-transparent px-6 pb-6 pt-12 sm:px-8 lg:absolute lg:inset-x-0 lg:bottom-14 lg:bg-none lg:pb-0 lg:pt-0">
        <p
          style={{ fontFamily: "'Caveat', cursive" }}
          className="text-3xl font-semibold tracking-wide text-white sm:text-4xl"
        >
          {member.name}
        </p>
        <div className="mt-1.5 flex items-center gap-2.5">
          <span className="h-0.5 w-6 bg-[#E50924]" />
          <p className="text-xs font-medium tracking-wide text-white/85">
            {member.designation}
          </p>
        </div>
      </div>
    </aside>
  );
}
