"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

export function QuenoxaBrandBanner() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24 });

  const ribbonX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const ribbonY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    const rect = bannerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={bannerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex w-[90%] max-w-[1340px] flex-col overflow-hidden rounded-sm bg-[#140204] shadow-[0_30px_80px_rgba(0,0,0,0.45)] lg:block lg:aspect-[2.5/1]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 68% 85% at 32% 38%, #c4081f 0%, #6d0410 48%, #1d0205 86%, #101010 100%)",
      }}
    >
      {/* Subtle top-left atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#E50924]/30 blur-3xl"
      />

      {/* 3D Flowing Glass Ribbons & Neon Lime Curves */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { x: ribbonX, y: ribbonY }}
        className="pointer-events-none relative order-2 h-48 w-full sm:h-60 lg:absolute lg:inset-0 lg:order-none lg:h-full"
      >
        <svg
          viewBox="0 0 1250 500"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="qxGlassRed" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#101010" stopOpacity="0.85" />
              <stop offset="35%" stopColor="#E50924" stopOpacity="0.55" />
              <stop offset="72%" stopColor="#ffffff" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#E50924" stopOpacity="0.65" />
            </linearGradient>

            <linearGradient id="qxGlassRim" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
              <stop offset="30%" stopColor="#ffffff" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#d4d8df" stopOpacity="0.7" />
              <stop offset="80%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.35" />
            </linearGradient>

            <linearGradient id="qxLimeCore" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3fa80e" stopOpacity="0.4" />
              <stop offset="40%" stopColor="#6DFF33" stopOpacity="0.95" />
              <stop offset="70%" stopColor="#b9ff99" stopOpacity="1" />
              <stop offset="100%" stopColor="#6DFF33" stopOpacity="0.8" />
            </linearGradient>

            <linearGradient id="qxChrome" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#101010" stopOpacity="0.85" />
              <stop offset="28%" stopColor="#e5e7eb" stopOpacity="0.85" />
              <stop offset="52%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="76%" stopColor="#6b7280" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#101010" stopOpacity="0.9" />
            </linearGradient>

            <filter id="qxLimeGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="14" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Back translucent glass arch */}
          <motion.path
            d="M -40 495 C 140 340, 320 470, 540 360 C 730 265, 810 10, 990 15 C 1110 18, 1140 160, 1270 110 L 1270 230 C 1100 280, 1020 120, 930 130 C 790 145, 720 380, 520 445 C 310 515, 140 410, -40 505 Z"
            fill="url(#qxGlassRed)"
            stroke="url(#qxGlassRim)"
            strokeWidth="2.5"
            animate={
              prefersReduced
                ? undefined
                : { y: [0, -6, 0] }
            }
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Neon Lime illuminated ribbon flowing bottom-left to upper-right */}
          <motion.path
            d="M -30 480 C 190 420, 420 430, 610 340 C 790 255, 845 110, 1020 120 C 1140 128, 1190 245, 1270 250 L 1270 305 C 1165 305, 1110 195, 995 190 C 835 182, 765 335, 595 405 C 395 488, 170 465, -30 505 Z"
            fill="url(#qxLimeCore)"
            filter="url(#qxLimeGlow)"
            opacity="0.92"
            animate={
              prefersReduced
                ? undefined
                : { opacity: [0.82, 0.98, 0.82], y: [0, 4, 0] }
            }
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Metallic silver & clear glass foreground wave */}
          <motion.path
            d="M -40 492 C 130 355, 305 355, 470 438 C 635 520, 745 185, 945 140 C 1090 108, 1175 135, 1270 90"
            fill="none"
            stroke="url(#qxChrome)"
            strokeWidth="12"
            strokeLinecap="round"
            animate={
              prefersReduced
                ? undefined
                : { y: [0, -4, 0] }
            }
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Specular glass highlight strand */}
          <motion.path
            d="M -20 496 C 145 365, 315 368, 480 448 C 645 528, 760 200, 960 155 C 1100 124, 1185 148, 1270 105"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.72"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={
              prefersReduced
                ? undefined
                : { y: [0, -4, 0] }
            }
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Secondary deep glass fold */}
          <path
            d="M 590 510 C 745 430, 825 270, 995 250 C 1110 235, 1190 290, 1275 275 L 1275 510 Z"
            fill="url(#qxGlassRed)"
            opacity="0.45"
          />
        </svg>
      </motion.div>

      {/* Left Brand Typography & Headline */}
      <div className="relative z-10 order-1 flex h-full flex-col justify-between px-6 py-7 sm:px-10 sm:py-9 lg:order-none lg:max-w-[58%] lg:px-14 lg:py-11">
        {/* Upper-left Brand Logo & Wordmark */}
        <div>
          <div className="flex items-center gap-2.5">
            <span className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              QUENO<span className="text-[#6DFF33]">X</span>A
            </span>
          </div>
          <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.28em] text-white/85 sm:text-[11px]">
            GLOBAL TECHNOLOGIES
          </p>
          <span
            aria-hidden="true"
            className="mt-4 block h-1 w-9 bg-[#6DFF33]"
          />
        </div>

        {/* Main Dominant Headline */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="my-6 lg:my-0"
        >
          <h2 className="text-2xl font-extrabold uppercase leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-[42px] xl:text-[48px]">
            WHERE TECHNOLOGY
            <br />
            MEETS POSSIBILITY<span className="text-[#6DFF33]">.</span>
          </h2>
        </motion.div>

        {/* Supporting Service Line */}
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-medium uppercase tracking-[0.22em] text-white/90 sm:text-xs">
          <span>AI</span>
          <span className="text-[#6DFF33]">|</span>
          <span>SOFTWARE</span>
          <span className="text-[#6DFF33]">|</span>
          <span>INTERNSHIPS</span>
          <span className="text-[#6DFF33]">|</span>
          <span>DIGITAL SOLUTIONS</span>
        </p>
      </div>
    </div>
  );
}
