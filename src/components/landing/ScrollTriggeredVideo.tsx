"use client";

import { useEffect, useRef } from "react";

export default function ScrollTriggeredVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const video = videoRef.current;
    if (!stage || !video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reduceMotion.matches) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="scroll-video-track">
      <div className="why-choose-video" ref={stageRef}>
        <video
          aria-label="Designers collaborating in a creative studio"
          className="scroll-video-media"
          loop
          muted
          playsInline
          poster="/become/1.jpg"
          preload="metadata"
          ref={videoRef}
        >
          <source src="/studio-scroll-video.mp4" type="video/mp4" />
        </video>
        <span className="scroll-video-caption">A CREATIVE TEAM, IN MOTION</span>
      </div>
    </div>
  );
}
