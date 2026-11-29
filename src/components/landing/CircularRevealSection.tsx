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
  const maskWrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    const maskWrapper = maskWrapperRef.current;
    const content = contentRef.current;
    const overlay = overlayRef.current;

    if (!track || !sticky || !maskWrapper || !content || !overlay) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let cachedContentHeight = 0;
    let cachedMaxRadius = 0;
    let cachedRevealDistance = 0;
    let cachedCloseDistance = 0;

    const calculateDimensions = () => {
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      // Distance from center of viewport to corners + buffer
      cachedMaxRadius = Math.hypot(vw / 2, vh / 2) + 24;

      // Dedicated scroll distances for the circular portal opening and closing (increased duration)
      cachedRevealDistance = Math.min(Math.round(vh * 2.1), 2000);
      cachedCloseDistance = Math.min(Math.round(vh * 2.1), 2000);

      // Measure content height
      const contentH = content.offsetHeight || vh;
      cachedContentHeight = contentH;

      const contentScrollDistance = Math.max(0, cachedContentHeight - vh);
      const holdDistance = Math.max(contentScrollDistance, Math.round(vh * 0.5));

      if (reduceMotion.matches) {
        track.style.height = "auto";
        sticky.style.position = "relative";
        sticky.style.height = "auto";
        sticky.style.overflow = "visible";
        maskWrapper.style.clipPath = "none";
        content.style.transform = "none";
        overlay.style.display = "none";
      } else {
        // Track height = Viewport + Reveal Distance + Hold Distance + Close Distance
        track.style.height = `${
          vh + cachedRevealDistance + holdDistance + cachedCloseDistance
        }px`;
        sticky.style.position = "sticky";
        sticky.style.height = "100vh";
        sticky.style.overflow = "hidden";
      }
    };

    const update = () => {
      rafId = 0;

      if (reduceMotion.matches) {
        maskWrapper.style.clipPath = "none";
        content.style.transform = "none";
        overlay.style.display = "none";
        return;
      }

      const trackRect = track.getBoundingClientRect();
      const scrolled = -trackRect.top;
      const vh = window.innerHeight;

      const contentScrollDistance = Math.max(0, cachedContentHeight - vh);
      const holdDistance = Math.max(contentScrollDistance, Math.round(vh * 0.5));

      const revealEnd = cachedRevealDistance;
      const holdEnd = revealEnd + holdDistance;
      const closeEnd = holdEnd + cachedCloseDistance;

      if (scrolled <= 0) {
        // Phase 0: Normal entrance under solid black overlay
        // Zero circular reveal while the section is still scrolling into view
        maskWrapper.style.clipPath = "circle(0px at 50% 50%)";
        content.style.transform = "translate3d(0, 0px, 0)";
        overlay.style.display = "block";
        overlay.style.opacity = "1";
      } else if (scrolled < revealEnd) {
        // Phase 1: Section reached fullscreen -> Pinned circular reveal expands from center
        overlay.style.display = "none";
        content.style.transform = "translate3d(0, 0px, 0)";

        const progress = scrolled / cachedRevealDistance;
        const eased = easeInOut(progress);
        const radius = Math.round(cachedMaxRadius * eased);

        // Circular mask applied to maskWrapper (centered at exact 50% 50% of viewport)
        maskWrapper.style.clipPath = `circle(${radius}px at 50% 50%)`;
      } else if (scrolled < holdEnd) {
        // Phase 2: Fully visible -> Smooth content scrolling through all cards
        overlay.style.display = "none";
        maskWrapper.style.clipPath = "none";

        const holdProgress = (scrolled - revealEnd) / holdDistance;
        const contentOffset = Math.round(contentScrollDistance * holdProgress);
        content.style.transform = `translate3d(0, -${contentOffset}px, 0)`;
      } else if (scrolled <= closeEnd) {
        // Phase 3: Reached end of cards -> Pinned circular close shrinks toward center
        overlay.style.display = "none";
        content.style.transform = `translate3d(0, -${contentScrollDistance}px, 0)`;

        const closeScrolled = scrolled - holdEnd;
        const closeProgress = Math.min(1, Math.max(0, closeScrolled / cachedCloseDistance));
        const remaining = 1 - closeProgress;

        if (remaining <= 0) {
          maskWrapper.style.clipPath = "circle(0px at 50% 50%)";
          overlay.style.display = "block";
          overlay.style.opacity = "1";
        } else {
          const eased = easeInOut(remaining);
          const radius = Math.round(cachedMaxRadius * eased);
          maskWrapper.style.clipPath = `circle(${radius}px at 50% 50%)`;
        }
      } else {
        // Phase 4: Closing animation fully completed -> Completely black, exits to next section
        maskWrapper.style.clipPath = "circle(0px at 50% 50%)";
        content.style.transform = `translate3d(0, -${contentScrollDistance}px, 0)`;
        overlay.style.display = "block";
        overlay.style.opacity = "1";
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
      {/* Sticky viewport stage pinned at top: 0 during reveal, hold, and close */}
      <div
        className="circular-reveal-sticky-stage sticky top-0 w-full overflow-hidden"
        ref={stickyRef}
        style={{ height: "100vh", backgroundColor: bgColor }}
      >
        {/* Masked viewport container: clip-path is applied to this viewport-sized element */}
        <div
          className="relative h-full w-full overflow-hidden"
          ref={maskWrapperRef}
          style={{ willChange: "clip-path" }}
        >
          {/* Section content translated during the fully visible hold phase */}
          <div
            className="relative z-10 w-full"
            ref={contentRef}
            style={{ willChange: "transform" }}
          >
            {children}
          </div>
        </div>

        {/* Black overlay covering section completely during entrance & exit */}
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
