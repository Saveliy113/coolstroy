"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

export function CurvedGallery({ children }: { children: ReactNode }) {
  const curveRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const curve = curveRef.current;
    const stage = stageRef.current;
    if (!curve || !stage) return;

    const cards = Array.from(stage.children) as HTMLElement[];
    if (cards.length === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let gap = 24;
    let radius = 780;
    let total = 0;
    let offset = 0;
    let velocity = 0;
    let dragging = false;
    let lastX = 0;
    let lastTime = 0;
    let visible = true;
    let rafId = 0;

    const measure = () => {
      const mobile = window.innerWidth < 640;
      width = mobile ? 220 : 300;
      gap = mobile ? 16 : 24;
      radius = mobile ? 460 : 780;
      curve.style.height = `${mobile ? 340 : 460}px`;
      cards.forEach((card) => {
        card.style.width = `${width}px`;
        card.style.margin = `${(-width * 2) / 3}px 0 0 ${-width / 2}px`;
      });
      total = cards.length * (width + gap);
    };

    const render = () => {
      cards.forEach((card, idx) => {
        let x = (((idx * (width + gap) + offset) % total) + total) % total;
        if (x > total / 2) x -= total;
        const theta = x / radius;
        const tx = radius * Math.sin(theta);
        const tz = radius * (1 - Math.cos(theta));
        card.style.transform = `translate3d(${tx.toFixed(1)}px,0,${tz.toFixed(1)}px) rotateY(${((-theta * 180) / Math.PI).toFixed(2)}deg)`;
        card.style.zIndex = String(1000 - Math.round(Math.abs(x)));
        card.style.visibility = Math.abs(theta) > 1.45 ? "hidden" : "visible";
      });
    };

    const tick = () => {
      if (visible) {
        if (!dragging) {
          velocity *= 0.94;
          offset += velocity + (reduce ? 0 : -0.35);
        }
        render();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      velocity = 0;
      lastX = e.clientX;
      lastTime = performance.now();
      curve.setPointerCapture(e.pointerId);
      curve.classList.add("cursor-grabbing");
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const now = performance.now();
      offset += dx;
      velocity = (dx / Math.max(1, now - lastTime)) * 16;
      lastX = e.clientX;
      lastTime = now;
    };

    const endDrag = () => {
      dragging = false;
      curve.classList.remove("cursor-grabbing");
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        offset -= e.deltaX;
        velocity = 0;
      }
    };

    const onResize = () => {
      measure();
      render();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
    });
    observer.observe(curve);

    curve.addEventListener("pointerdown", onPointerDown);
    curve.addEventListener("pointermove", onPointerMove);
    curve.addEventListener("pointerup", endDrag);
    curve.addEventListener("pointercancel", endDrag);
    curve.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize);

    measure();
    render();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      curve.removeEventListener("pointerdown", onPointerDown);
      curve.removeEventListener("pointermove", onPointerMove);
      curve.removeEventListener("pointerup", endDrag);
      curve.removeEventListener("pointercancel", endDrag);
      curve.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      ref={curveRef}
      aria-label="Галерея работ, можно листать"
      className="curve relative mt-xl h-[340px] sm:h-[460px] cursor-grab select-none overflow-hidden"
    >
      <div ref={stageRef} className="curve-stage absolute inset-0">
        {children}
      </div>
    </div>
  );
}
