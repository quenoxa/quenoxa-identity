// Built using Hyperiux Vault: https://vault.hyperiux.com

"use client";

import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";

type CSSVars = CSSProperties & Record<string, string | number | undefined>;

export interface HoverStackCard {
  id?: number;
  quote: string;
  tag?: string;
  bg: string;
  accent?: string;
}

interface PreparedHoverStackCard extends HoverStackCard {
  _rotation: number;
  _baseX: number;
  _baseZ: number;
}

export interface HoverStackProps {
  cards?: HoverStackCard[];
  cardWidth?: number;
  cardHeight?: number;
  overlap?: number;
  hoverLift?: number;
  pushDistance?: number;
  spread?: number;
  rotation?: number;
  duration?: number;
  accentColor?: string;
  showQuotes?: boolean;
  className?: string;
}

const PRESET_ROTATIONS = [-6, 3, -3, 5, -4, 6, 3, -6, 2, -5];

const DEFAULT_CARDS: HoverStackCard[] = [
  {
    quote:
      "Planning and executing marketing initiatives aligned with QUENOXA's business objectives.",
    tag: "Marketing Strategy",
    bg: "#FFF0F1",
    accent: "text-[#17191D]",
  },
  {
    quote: "Building a strong and consistent brand identity for QUENOXA.",
    tag: "Brand Development",
    bg: "#35070D",
    accent: "text-white",
  },
  {
    quote:
      "Identifying opportunities to strengthen market presence and reach relevant audiences.",
    tag: "Market Expansion",
    bg: "#E50924",
    accent: "text-white",
  },
];

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function CardFooter({ index, tag }: { index: number; tag?: string }) {
  return (
    <div className="relative z-[2] flex flex-col gap-2.5">
      <div className="h-px w-full bg-current/15" />
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-black text-white shadow-[0_4px_12px_rgba(0,0,0,0.18)]">
            <ArrowUpRight className="size-[13px]" />
          </span>
          <span className="truncate text-[10px] font-semibold uppercase tracking-[0.14em]">
            {tag ? "Focus" : "Explore"}
          </span>
        </div>
        <span className="shrink-0 text-[10px] font-medium uppercase tabular-nums tracking-[0.14em] opacity-65">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

const emptySubscribe = () => () => {};

function subscribeSmallViewport(callback: () => void) {
  const mq = window.matchMedia("(max-width: 639px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getSmallViewportSnapshot() {
  return window.matchMedia("(max-width: 639px)").matches;
}

function HoverStack({
  cards = DEFAULT_CARDS,
  cardWidth = 280,
  cardHeight = 360,
  overlap = 96,
  hoverLift = 30,
  pushDistance = 235,
  spread = 24,
  rotation = 7,
  duration = 0.5,
  accentColor = "transparent",
  showQuotes = true,
  className = "",
}: HoverStackProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const hasMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isSmallViewport = useSyncExternalStore(
    subscribeSmallViewport,
    getSmallViewportSnapshot,
    () => false
  );
  const [reduceMotion, setReduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false)
  );

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;

    const onChange = (event: MediaQueryListEvent) => {
      setReduceMotion(event.matches);
    };

    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const effectiveCardWidth = isSmallViewport
    ? Math.min(cardWidth, 148)
    : cardWidth;
  const effectiveCardHeight = isSmallViewport
    ? Math.min(cardHeight, 198)
    : cardHeight;
  const effectiveOverlap = isSmallViewport ? Math.min(overlap, 82) : overlap;
  const effectivePushDistance = isSmallViewport
    ? Math.min(pushDistance, 28)
    : pushDistance;

  const preparedCards: PreparedHoverStackCard[] = useMemo(() => {
    const rotationScale = rotation / 7;

    return cards.map((card, index) => {
      const presetRotation =
        PRESET_ROTATIONS[index % PRESET_ROTATIONS.length] +
        (index % 2 === 0 ? 0 : 1);

      const baseX = index * effectiveOverlap;

      return {
        ...card,
        _rotation: presetRotation * rotationScale,
        _baseX: baseX,
        _baseZ: index + 1,
      };
    });
  }, [cards, effectiveOverlap, rotation]);

  const effectiveActive = reduceMotion ? null : activeIndex;

  const getCardStyle = (
    card: PreparedHoverStackCard,
    index: number
  ): CSSVars => {
    const isActive = effectiveActive === index;
    const hasActive = effectiveActive !== null;

    let x = card._baseX;
    let y = 0;
    let rotate = card._rotation;
    let zIndex = card._baseZ;
    let scale = 1;

    if (reduceMotion) {
      if (isActive) zIndex = 999;

      return {
        "--card-width": `${effectiveCardWidth}px`,
        "--card-height": `${effectiveCardHeight}px`,
        transform: `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg) scale(1)`,
        zIndex,
        transition: "none",
        background: card.bg,
      };
    }

    let boxShadow;

    if (hasActive) {
      if (index < effectiveActive) {
        x -= effectivePushDistance;
        y -= spread * 0.4;
      } else if (index > effectiveActive) {
        x += effectivePushDistance;
        y += spread * 0.4;
      }

      if (isActive) {
        x = card._baseX;
        y = -hoverLift;
        rotate = 0;
        zIndex = 999;
        scale = 1.035;
        boxShadow = `0 0 0 3px ${accentColor}`;
      }
    }

    const activeMs = Math.max(0, duration) * 1000;
    const transition = isActive
      ? `transform ${activeMs}ms cubic-bezier(0.22, 1.6, 0.32, 1), box-shadow ${activeMs * (900 / 700)}ms cubic-bezier(0.22, 1.6, 0.32, 1)`
      : hasActive
        ? `transform ${activeMs}ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow ${activeMs}ms cubic-bezier(0.22, 1, 0.36, 1)`
        : `transform ${activeMs * (480 / 700)}ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow ${activeMs * (380 / 700)}ms cubic-bezier(0.4, 0, 0.2, 1)`;

    return {
      "--card-width": `${effectiveCardWidth}px`,
      "--card-height": `${effectiveCardHeight}px`,
      transform: `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg) scale(${scale})`,
      zIndex,
      transition,
      background: card.bg,
      boxShadow,
    };
  };

  const totalWidth =
    preparedCards.length > 0
      ? preparedCards.at(-1)!._baseX + effectiveCardWidth
      : effectiveCardWidth;

  if (!hasMounted) {
    return null;
  }

  return (
    <div className={`relative w-full ${className}`}>
      <div
        className="relative mx-auto max-w-full"
        style={{
          "--stack-width": `${totalWidth}px`,
          "--stack-height": `${effectiveCardHeight + (reduceMotion ? 0 : hoverLift) + 16}px`,
          width: "var(--stack-width)",
          height: "var(--stack-height)",
        } as CSSVars}
      >
        {preparedCards.map((card, index) => (
          <div
            key={card.id ?? index}
            className={`absolute left-0 top-4 flex h-[var(--card-height)] w-[var(--card-width)] origin-[center_center] cursor-pointer select-none flex-col justify-between overflow-hidden rounded-2xl border border-black/10 p-3.5 shadow-[0_12px_30px_rgba(23,25,29,0.12)] will-change-transform sm:p-5 ${card.accent || ""}`}
            style={getCardStyle(card, index)}
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
            onClick={() =>
              setActiveIndex((prev) => (prev === index ? null : index))
            }
          >
            {card.tag && (
              <p className="relative z-[2] text-xs font-bold leading-snug tracking-tight sm:text-sm">
                {card.tag}
              </p>
            )}

            <div className="relative z-[2] flex flex-1 items-center py-1.5 sm:py-2">
              <p className="m-0 max-w-[98%] text-[11px] leading-relaxed opacity-90 sm:text-xs">
                {showQuotes ? `“${card.quote}”` : card.quote}
              </p>
            </div>

            <CardFooter index={index} tag={card.tag} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default HoverStack;
