"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface CircularRevealSectionProps {
  children: ReactNode;
  /** Optional custom section ID for anchor links */
  id?: string;
  /** Background tone for the dark mask/backdrop */
  bgColor?: string;
}

/** Smoothstep easing for cinematic acceleration and deceleration */
function easeInOut(t: number): number {
  const v = Math.min(1, Math.max(0, t));
  return v * v * (3 - 2 * v);
}

export default function CircularRevealSection({
  children,
  id = "work",
  bgColor = "#111111",
}: CircularRevealSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    const overlay = overlayRef.current;

    if (!container || !content || !overlay) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const update = () => {
      rafId = 0;

      if (reduceMotion.matches) {
        content.style.clipPath = "none";
        overlay.style.display = "none";
        return;
      }

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      // Distance from center of viewport to corners + buffer
      const maxRadius = Math.hypot(vw / 2, vh / 2) + 24;

      // 1. Reveal/Close when entering or exiting at the TOP:
      // When rect.top >= vh: section is completely below viewport (progress = 0)
      // When rect.top <= 0: top of section has reached top of viewport (progress = 1)
      const enterProgress = Math.min(1, Math.max(0, (vh - rect.top) / vh));

      // 2. Reveal/Close when entering or exiting at the BOTTOM:
      // When rect.bottom <= 0: section has completely left through top of viewport (progress = 0)
      // When rect.bottom >= vh: bottom of section is at or below viewport bottom (progress = 1)
      const exitProgress = Math.min(1, Math.max(0, rect.bottom / vh));

      // Unified continuous reversible progress [0, 1]:
      const progress = Math.min(enterProgress, exitProgress);

      if (progress <= 0) {
        // Section is completely outside the viewport
        content.style.clipPath = "circle(0px at 50% 50%)";
        overlay.style.display = "block";
        overlay.style.opacity = "1";
      } else if (progress >= 1) {
        // Section is fully in the intended viewing position
        content.style.clipPath = "none";
        overlay.style.display = "none";
      } else {
        // Active reveal or close animation
        overlay.style.display = "none";

        const eased = easeInOut(progress);
        const radius = Math.round(maxRadius * eased);

        // Calculate center of circular mask in section coordinates:
        // When section is in viewport, targetCenterY aligns with exact center of viewport (50vh)
        const targetCenterY = vh / 2 - rect.top;
        const minCenterY = Math.max(0, -rect.top);
        const maxCenterY = Math.min(rect.height, vh - rect.top);
        const clampedCenterY = Math.round(
          Math.max(minCenterY, Math.min(maxCenterY, targetCenterY))
        );

        content.style.clipPath = `circle(${radius}px at 50% ${clampedCenterY}px)`;
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reduceMotion.addEventListener("change", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reduceMotion.removeEventListener("change", scheduleUpdate);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      className="circular-reveal-section-container relative w-full overflow-hidden"
      id={id}
      ref={containerRef}
      style={{ backgroundColor: bgColor }}
    >
      {/* Section content masked by circular clip-path */}
      <div
        className="relative z-10 w-full"
        ref={contentRef}
        style={{ willChange: "clip-path" }}
      >
        {children}
      </div>

      {/* Black overlay covering section when completely outside viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        ref={overlayRef}
        style={{
          backgroundColor: bgColor,
          willChange: "opacity",
        }}
      />
    </div>
  );
}
