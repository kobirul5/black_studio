"use client";

import { useEffect, useRef } from "react";

const ZOOM_IN_END = 0.3;
const ZOOM_OUT_START = 0.7;
const VIDEO_ASPECT_RATIO = 64 / 27;

function easeInOut(progress: number) {
  const value = Math.min(1, Math.max(0, progress));
  return value * value * (3 - 2 * value);
}

export default function ScrollTriggeredVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoFrameRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    const videoFrame = videoFrameRef.current;
    const video = videoRef.current;
    if (!stage || !track || !videoFrame || !video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrameId = 0;
    let playbackStartFrame = 0;
    let shouldPlay = false;
    let playbackPhase = false;
    let playRequest = 0;
    let rewindWhenReady = false;

    const rewind = () => {
      video.pause();
      if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
        video.currentTime = 0;
        rewindWhenReady = false;
      } else {
        rewindWhenReady = true;
      }
    };

    const handleLoadedMetadata = () => {
      if (rewindWhenReady && !shouldPlay) {
        video.currentTime = 0;
        rewindWhenReady = false;
      }
    };

    const handlePlaying = () => stage.style.setProperty("--video-playing", "1");
    const handlePause = () => stage.style.setProperty("--video-playing", "0");

    const startPlayback = () => {
      shouldPlay = true;
      const requestId = ++playRequest;
      playbackStartFrame = window.requestAnimationFrame(() => {
        playbackStartFrame = 0;
        if (!shouldPlay || requestId !== playRequest || reduceMotion.matches) return;

        void video.play().then(() => {
          if (!shouldPlay || requestId !== playRequest) video.pause();
        }).catch(() => {
          if (requestId === playRequest) shouldPlay = false;
        });
      });
    };

    const update = () => {
      animationFrameId = 0;
      const bounds = track.getBoundingClientRect();
      const scrollDistance = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const progress = Math.min(1, Math.max(0, -bounds.top / scrollDistance));
      let expand = 0;
      if (!reduceMotion.matches) {
        if (progress < ZOOM_IN_END) {
          expand = easeInOut(progress / ZOOM_IN_END);
        } else if (progress < ZOOM_OUT_START) {
          expand = 1;
        } else {
          expand = easeInOut((1 - progress) / (1 - ZOOM_OUT_START));
        }
      }

      const stageWidth = stage.clientWidth;
      const stageHeight = stage.clientHeight;
      const clampedExpand = Math.min(1, Math.max(0, expand));
      const frameWidth = videoFrame.offsetWidth || Math.min(stageWidth * 0.86, stageHeight * 0.66 * VIDEO_ASPECT_RATIO);
      const frameHeight = videoFrame.offsetHeight || frameWidth / VIDEO_ASPECT_RATIO;
      const fullscreenScale = Math.max(stageWidth / frameWidth, stageHeight / frameHeight);
      videoFrame.style.setProperty("--video-scale", String(1 + (fullscreenScale - 1) * clampedExpand));
      videoFrame.style.setProperty("--frame-radius", `${24 * (1 - clampedExpand)}px`);
      stage.style.setProperty("--video-expand", String(clampedExpand));

      const playDuringHold = !reduceMotion.matches && progress >= ZOOM_IN_END && progress < ZOOM_OUT_START;
      if (playDuringHold && !playbackPhase) {
        playbackPhase = true;
        startPlayback();
      } else if (!playDuringHold && playbackPhase) {
        playbackPhase = false;
        shouldPlay = false;
        playRequest += 1;
        if (playbackStartFrame) window.cancelAnimationFrame(playbackStartFrame);
        playbackStartFrame = 0;
        rewind();
      }
    };

    const requestUpdate = () => {
      if (!animationFrameId) animationFrameId = window.requestAnimationFrame(update);
    };

    update();
    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("playing", handlePlaying);
    video.addEventListener("pause", handlePause);
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    reduceMotion.addEventListener("change", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reduceMotion.removeEventListener("change", requestUpdate);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      if (playbackStartFrame) window.cancelAnimationFrame(playbackStartFrame);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("playing", handlePlaying);
      video.removeEventListener("pause", handlePause);
      shouldPlay = false;
      playbackPhase = false;
      playRequest += 1;
      rewind();
    };
  }, []);

  return (
    <div className="scroll-video-track" ref={trackRef}>
      <div className="why-choose-video" ref={stageRef}>
        <div className="scroll-video-frame" ref={videoFrameRef}>
          <video
            aria-label="Designers collaborating in a creative studio"
            className="scroll-video-media"
            loop
            muted
            playsInline
            preload="auto"
            ref={videoRef}
          >
            <source src="/studio-scroll-video.mp4" type="video/mp4" />
          </video>
          <span aria-hidden="true" className="scroll-video-play">
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5.8c0-.8.9-1.3 1.6-.9l10 6.2a1 1 0 0 1 0 1.8l-10 6.2a1.05 1.05 0 0 1-1.6-.9V5.8Z" />
            </svg>
          </span>
        </div>
        <span className="scroll-video-caption">A CREATIVE TEAM, IN MOTION</span>
      </div>
    </div>
  );
}
