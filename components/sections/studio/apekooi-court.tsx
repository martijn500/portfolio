"use client";
import React from "react";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";

/** The Studio Apekooi monkey on its gym floor. The eyes follow the pointer. */
export default function ApekooiCourt() {
  const svgRef = React.useRef<SVGSVGElement>(null);
  const eyesRef = React.useRef<SVGGElement>(null);
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    const look = (event: PointerEvent) => {
      if (!svgRef.current || !eyesRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const dx = event.clientX - rect.left - rect.width / 2;
      const dy = event.clientY - rect.top - rect.height / 2;
      const distance = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, (distance / rect.width) * 2.5);
      const x = (dx / distance) * 26 * reach;
      const y = (dy / distance) * 20 * reach;
      eyesRef.current.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    };

    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, [prefersReducedMotion]);

  return (
    <div className="relative h-full min-h-72 md:min-h-96 overflow-hidden bg-[#d99f5d]">
      <div className="absolute inset-x-0 bottom-[16%] h-2.5 bg-[#c6342c]" />
      <div className="absolute inset-y-0 left-[9%] w-2.5 bg-white" />
      <svg
        ref={svgRef}
        aria-hidden="true"
        viewBox="-390 -290 780 580"
        fill="none"
        strokeWidth="15"
        className="absolute inset-0 m-auto w-[82%] overflow-visible"
      >
        <path d="M0-3000V3000" stroke="#1f56b8" />
        <g stroke="#c6342c">
          <circle cx="-292" cy="-30" r="82" />
          <circle cx="292" cy="-30" r="82" />
        </g>
        <circle r="272" fill="#1f56b8" stroke="#fff" />
        <path
          d="M0-84A108 108 0 0 0-192-28A108 108 0 0 0-150 58A152 116 0 1 0 150 58A108 108 0 0 0 192-28A108 108 0 0 0 0-84z"
          fill="#d99f5d"
          stroke="#fff"
          strokeLinejoin="round"
        />
        <g ref={eyesRef} fill="#1c2430">
          <circle cx="-88" cy="-16" r="26" />
          <circle cx="88" cy="-16" r="26" />
        </g>
        <g fill="#1c2430">
          <circle cx="-20" cy="60" r="8.5" />
          <circle cx="20" cy="60" r="8.5" />
        </g>
        <path d="M-92 104A110 86 0 0 0 92 104" stroke="#c6342c" />
      </svg>
    </div>
  );
}
