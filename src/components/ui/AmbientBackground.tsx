"use client";

import { useEffect, useRef } from "react";

export function AmbientBackground() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;
    let currentX = targetX;
    let currentY = targetY;

    const handleMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 280}px, ${currentY - 280}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
    >
      {/* Subtle architectural grid */}
      <div className="ambient-grid absolute inset-0 opacity-70" />

      {/* Drifting monochrome glow orbs */}
      <div className="animate-float-slow absolute -top-32 left-1/4 h-[34rem] w-[34rem] rounded-full bg-white/[0.045] blur-[120px]" />
      <div className="animate-float-reverse absolute top-1/2 -right-24 h-[28rem] w-[28rem] rounded-full bg-white/[0.035] blur-[120px]" />
      <div className="animate-float-slow absolute -bottom-32 left-1/3 h-[26rem] w-[26rem] rounded-full bg-white/[0.03] blur-[110px]" />

      {/* Smooth pointer-following spotlight */}
      <div
        ref={glowRef}
        className="hidden h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.065)_0%,rgba(255,255,255,0.02)_35%,transparent_70%)] transition-opacity duration-500 will-change-transform md:block"
      />

      {/* Ultra-subtle scanning line */}
      <div className="animate-scanline absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}
