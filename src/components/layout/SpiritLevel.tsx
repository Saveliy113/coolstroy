"use client";

import { useRef, useState } from "react";

interface SpiritLevelProps {
  leftLabel: string;
  rightLabel: string;
}

const MAX_OFFSET_PX = 96;

export function SpiritLevel({ leftLabel, rightLabel }: SpiritLevelProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const [bubbleX, setBubbleX] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = barRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const nextX = Math.max(-MAX_OFFSET_PX, Math.min(MAX_OFFSET_PX, -dx * MAX_OFFSET_PX));
    setBubbleX(nextX);
  };

  const handleMouseLeave = () => {
    setBubbleX(0);
  };

  return (
    <div
      ref={barRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[60px] flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 rounded-component px-6 py-4 md:py-0 font-display text-[12px] font-medium uppercase leading-none tracking-[0.08em] text-text-4"
      style={{
        background: "linear-gradient(180deg, #3A352D 0%, var(--text1) 55%)",
        boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.08), var(--shadow-2)",
      }}
    >
      <span
        aria-hidden="true"
        className="hidden sm:block absolute left-2.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-text-3"
      />
      <span
        aria-hidden="true"
        className="hidden sm:block absolute right-2.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-text-3"
      />

      <span className="font-semibold tracking-[0.1em]">{leftLabel}</span>

      <span
        aria-hidden="true"
        className="relative md:absolute md:left-1/2 md:top-1/2 h-7 w-[220px] sm:w-[240px] md:-translate-x-1/2 md:-translate-y-1/2 overflow-hidden rounded-pill"
        style={{
          background:
            "linear-gradient(180deg, #FFE38A 0%, var(--accent) 55%, #E09A00 100%)",
          boxShadow:
            "inset 0 0 0 1.5px rgba(31, 28, 23, 0.55), inset 0 3px 4px rgba(255, 255, 255, 0.45), 0 0 0 4px #2A2620",
        }}
      >
        <span
          className="absolute bottom-0 top-0 z-20 w-[2px] bg-text-1/75"
          style={{ left: "calc(50% - 26px)" }}
        />
        <span
          className="absolute bottom-0 top-0 z-20 w-[2px] bg-text-1/75"
          style={{ left: "calc(50% + 24px)" }}
        />
        <span
          className="absolute left-1/2 top-1/2 z-10 -ml-5 -mt-[9px] h-[18px] w-10 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at 40% 35%, #FFFFFF 0%, #FFF6D6 45%, rgba(255, 246, 214, 0.6) 100%)",
            boxShadow: "inset 0 -2px 3px rgba(224, 154, 0, 0.5)",
            transform: `translateX(${bubbleX.toFixed(1)}px)`,
            transition: "transform 900ms cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        />
      </span>

      <span className="font-semibold tracking-[0.1em]">{rightLabel}</span>
    </div>
  );
}
