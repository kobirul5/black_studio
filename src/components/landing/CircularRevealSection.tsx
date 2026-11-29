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
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    const content = contentRef.current;
    const overlay = overlayRef.current;
    const backdrop = backdropRef.current;

    if (!track || !sticky || !content || !overlay || !backdrop) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let cachedContentHeight = 0;
    let cachedMaxRadius = 0;
    let cachedPinDistance = 0;

    const calculateDimensions = () => {
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      // Distance from viewport center to any corner + buffer to cleanly clear corners
      cachedMaxRadius = Math.hypot(vw / 2, vh / 2) + 24;

      // Pin distance: responsive scroll distance for the circular expansion
      cachedPinDistance = Math.min(Math.round(vh * 0.85), 750);

      // Measure content height
      const contentH = content.offsetHeight || vh;
      cachedContentHeight = contentH;

      if (reduceMotion.matches) {
        track.style.height = "auto";
        sticky.style.position = "relative";
        content.style.clipPath = "none";
        overlay.style.display = "none";
        backdrop.style.display = "none";
      } else {
        track.style.height = `${cachedContentHeight + cachedPinDistance}px`;
        sticky.style.position = "sticky";
        backdrop.style.display = "block";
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
        // Before entering: completely black, circle radius = 0
        content.style.clipPath = "circle(0px at 50% 50vh)";
        overlay.style.display = "block";
        overlay.style.opacity = "1";
      } else if (scrolled < cachedPinDistance) {
        // Active reveal phase: circular mask expands from center (50% 50vh)
        const rawProgress = scrolled / cachedPinDistance;
        const eased = easeInOut(rawProgress);
        const radius = Math.round(cachedMaxRadius * eased);

        content.style.clipPath = `circle(${radius}px at 50% 50vh)`;
        overlay.style.display = "none";
      } else {
        // Fully revealed: remove clip-path so normal scrolling & interactions proceed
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

    // ResizeObserver ensures height stays accurate even if fonts/images load late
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
      {/* Sticky viewport stage pinned at top: 0 during reveal */}
      <div
        className="circular-reveal-sticky-stage sticky top-0 w-full overflow-hidden"
        ref={stickyRef}
      >
        {/* Solid dark backdrop visible outside the expanding circle */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 pointer-events-none"
          ref={backdropRef}
          style={{ backgroundColor: bgColor }}
        />

        {/* Section content masked by circular clip-path */}
        <div
          className="relative z-10 w-full"
          ref={contentRef}
          style={{ willChange: "clip-path" }}
        >
          {children}
        </div>

        {/* Initial black overlay positioned above the section */}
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
