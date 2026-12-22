"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/layout/Container";

export function TapeMeasure() {
  const trackRef = useRef<HTMLDivElement>(null);
  const tapeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const tape = tapeRef.current;
    if (!track || !tape) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tape.style.setProperty("--tape-p", "1");
      return;
    }

    let frameId = 0;

    const update = () => {
      frameId = 0;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.max(
        0,
        Math.min(1, (vh * 0.92 - rect.top) / (vh * 0.57)),
      );
      tape.style.setProperty("--tape-p", progress.toFixed(4));
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <Container size="shell">
      <div
        ref={trackRef}
        aria-hidden="true"
        className="relative my-md h-11 overflow-hidden rounded-control bg-surface-2 shadow-[inset_0_1px_2px_rgba(31,28,23,0.08)]"
      >
        <div
          ref={tapeRef}
          className="tape-measure relative h-11 overflow-hidden bg-accent pl-7 text-on-accent shadow-[inset_0_-1px_0_rgba(31,28,23,0.18)]"
        >
          <div className="tape-scale">
            {Array.from({ length: 60 }, (_, idx) => (
              <span key={idx + 1}>{idx + 1}</span>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
