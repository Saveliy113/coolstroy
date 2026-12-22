"use client";

import { useEffect, useRef } from "react";

export function ServicesSketch() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      svg.classList.add("is-drawn");
      return;
    }

    const paths = Array.from(
      svg.querySelectorAll<SVGPathElement>("path:not(.thin)"),
    );

    paths.forEach((path, idx) => {
      const length = path.getTotalLength();
      path.classList.add("draw");
      path.style.strokeDasharray = String(length);
      path.style.strokeDashoffset = String(length);
      path.style.transitionDelay = `${idx * 0.18}s`;
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        svg.classList.add("is-drawn");
        paths.forEach((path) => {
          path.style.strokeDashoffset = "0";
        });
        observer.disconnect();
      },
      { threshold: 0.3 },
    );

    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={svgRef}
      className="sketch pointer-events-none absolute top-6 -right-[120px] sm:-right-[60px] -z-10 w-[360px] sm:w-[560px] text-text-3 opacity-55 [mask-image:radial-gradient(70%_70%_at_60%_45%,#000_40%,transparent)]"
      viewBox="0 0 520 380"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M260 340 L433 240 L260 140 L87 240 Z" />
      <path d="M87 240 L87 110 L260 10 L260 140 M260 10 L433 110 L433 240" />
      <path
        className="thin"
        d="M216.8 315 L389.8 215 M173.5 290 L346.5 190 M130.3 265 L303.3 165 M303.3 315 L130.3 215 M346.5 290 L173.5 190 M389.8 265 L216.8 165"
      />
      <path d="M312 125 L372.5 160 L372.5 100 L312 65 Z M342 142.5 L342 82.5 M312 95 L372.5 130" />
      <path d="M147.5 205 L147.5 110 L190.8 85 L190.8 180" />
      <path className="thin" d="M147.5 205 Q175 215 190.8 180" />
      <path d="M277 350 L450 250 M272 341 L282 359 M445 241 L455 259" />
      <text transform="translate(356 314) rotate(-30)">4 200</text>
      <path d="M66 240 L66 110 M60 240 L72 240 M60 110 L72 110" />
      <text transform="translate(60 196) rotate(-90)">2 700</text>
      <text x="300" y="30">Разрез · М 1:50</text>
    </svg>
  );
}
