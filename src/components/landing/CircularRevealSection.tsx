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
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    const content = contentRef.current;
    const overlay = overlayRef.current;

    if (!track || !sticky || !content || !overlay) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let cachedContentHeight = 0;
    let cachedMaxRadius = 0;
    let cachedRevealDistance = 0;

    const calculateDimensions = () => {
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      // Distance from center of viewport to corners + buffer
      cachedMaxRadius = Math.hypot(vw / 2, vh / 2) + 24;

      // Dedicated scroll distance for the circular portal opening/closing
      cachedRevealDistance = Math.min(Math.round(vh * 0.75), 650);

      // Measure content height
      const contentH = content.offsetHeight || vh;
      cachedContentHeight = contentH;

      if (reduceMotion.matches) {
        track.style.height = "auto";
        sticky.style.position = "relative";
        content.style.clipPath = "none";
        overlay.style.display = "none";
      } else {
        // Track height = content height + dedicated reveal scroll distance
        track.style.height = `${cachedContentHeight + cachedRevealDistance}px`;
        sticky.style.position = "sticky";
      }
    };

    const update = () => {
      rafId = 0;

      if (reduceMotion.matches) {
        content.style.clipPath = "none";
        overlay.style.display = "none";
        return;
      }

      const trackRect = track.getBoundingClientRect();
      const scrolled = -trackRect.top;

      if (scrolled <= 0) {
        // 1. Initial entrance: section enters viewport normally under solid black overlay
        // Zero circular reveal while section is still moving upward into view
        content.style.clipPath = "circle(0px at 50% 50vh)";
        overlay.style.display = "block";
        overlay.style.opacity = "1";
      } else if (scrolled < cachedRevealDistance) {
        // 2. Fullscreen reached: section pins at top: 0 and circular portal expands
        overlay.style.display = "none";
        const progress = scrolled / cachedRevealDistance;
        const eased = easeInOut(progress);
        const radius = Math.round(cachedMaxRadius * eased);

        content.style.clipPath = `circle(${radius}px at 50% 50vh)`;
      } else {
        // 3. Fully revealed: section unpins and scrolls normally through all cards
        content.style.clipPath = "none";
        overlay.style.display = "none";
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const handleResize = () => {
      calculateDimensions();
      scheduleUpdate();
    };

    const resizeObserver = new ResizeObserver(() => {
      calculateDimensions();
      scheduleUpdate();
    });

    resizeObserver.observe(content);
    calculateDimensions();
    update();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize);
    reduceMotion.addEventListener("change", handleResize);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
      reduceMotion.removeEventListener("change", handleResize);
      resizeObserver.disconnect();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      className="circular-reveal-section-track relative w-full"
      id={id}
      ref={trackRef}
      style={{ backgroundColor: bgColor }}
    >
      {/* Sticky container pins at top: 0 only during the dedicated reveal phase */}
      <div
        className="circular-reveal-sticky-stage sticky top-0 w-full"
        ref={stickyRef}
      >
        {/* Section content masked by circular clip-path */}
        <div
          className="relative z-10 w-full"
          ref={contentRef}
          style={{ willChange: "clip-path" }}
        >
          {children}
        </div>

        {/* Black overlay covering section completely during initial entrance */}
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
    </div>
  );
}
