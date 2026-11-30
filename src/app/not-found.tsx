"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import HangingLamp from "@/components/not-found/HangingLamp";

export default function NotFound() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Countdown timer state initialized to match reference image (03 : 18 : 03 : 33)
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 18,
    minutes: 3,
    seconds: 33,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 4000);
      setEmail("");
    }
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#101012] px-4 pt-24 pb-16 text-white selection:bg-neutral-800 selection:text-white">
      {/* Background radial vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(28, 28, 32, 0.4) 0%, rgba(14, 14, 16, 0.95) 75%, #0d0d0f 100%)",
        }}
      />

      {/* 
        Animated Hanging Light & Moving Beam:
        Swings smoothly from left to right and right to left
      */}
      <HangingLamp />

      {/* Main Content Container */}
      <div className="relative z-30 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* COMING SOON Heading with Dual-layer Lighting Effect */}
        <div className="notfound-mask-container relative mt-16 sm:mt-24 md:mt-28">
          {/* Base Dark/Subtle layer */}
          <h1 className="notfound-bg-text text-5xl font-extrabold tracking-[0.08em] sm:text-7xl md:text-8xl lg:text-[104px]">
            COMING SOON
          </h1>

          {/* 
            Illuminated Foreground layer:
            The glowing light beam reflects dynamically as the lamp swings
          */}
          <h1
            aria-hidden="true"
            className="notfound-lit-text pointer-events-none absolute inset-0 text-5xl font-extrabold tracking-[0.08em] sm:text-7xl md:text-8xl lg:text-[104px]"
            style={{
              maskImage:
                "radial-gradient(ellipse 480px 240px at 50% 35%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0) 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 480px 240px at 50% 35%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0) 80%)",
            }}
          >
            COMING SOON
          </h1>
        </div>

        {/* Subtitle / Description */}
        <p className="mt-6 max-w-md text-xs leading-relaxed text-neutral-400 sm:mt-8 sm:max-w-lg sm:text-sm md:text-[13px] md:leading-6">
          Customize this page with your own branding, launch message, and countdown to create a professional pre-launch experience.
        </p>

        {/* Countdown Timer */}
        <div className="mt-8 flex items-center justify-center gap-6 sm:mt-10 sm:gap-10 md:gap-12">
          {/* Days */}
          <div className="flex flex-col items-center">
            <span className="text-2xl font-semibold tracking-tight text-neutral-100 sm:text-3xl md:text-4xl">
              {pad(timeLeft.days)}
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.16em] text-neutral-500 uppercase sm:text-[10px]">
              DAYS
            </span>
          </div>

          {/* Hours */}
          <div className="flex flex-col items-center">
            <span className="text-2xl font-semibold tracking-tight text-neutral-100 sm:text-3xl md:text-4xl">
              {pad(timeLeft.hours)}
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.16em] text-neutral-500 uppercase sm:text-[10px]">
              HOURS
            </span>
          </div>

          {/* Minutes */}
          <div className="flex flex-col items-center">
            <span className="text-2xl font-semibold tracking-tight text-neutral-100 sm:text-3xl md:text-4xl">
              {pad(timeLeft.minutes)}
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.16em] text-neutral-500 uppercase sm:text-[10px]">
              MINUTES
            </span>
          </div>

          {/* Seconds */}
          <div className="flex flex-col items-center">
            <span className="text-2xl font-semibold tracking-tight text-neutral-100 sm:text-3xl md:text-4xl">
              {pad(timeLeft.seconds)}
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.16em] text-neutral-500 uppercase sm:text-[10px]">
              SECONDS
            </span>
          </div>
        </div>

        {/* Waitlist Subscription Bar */}
        <form
          onSubmit={handleSubmit}
          className="mt-12 flex w-full max-w-[390px] items-center rounded-full border border-neutral-800 bg-[#151517]/85 p-1.5 shadow-[0_8px_30px_rgb(0,0,0,0.5)] backdrop-blur-md transition-all focus-within:border-neutral-600 sm:mt-14"
        >
          {/* Mail icon */}
          <div className="pl-3.5 pr-2 text-neutral-400">
            <svg
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <rect x="2" y="4" width="20" height="16" rx="4" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </div>

          {/* Input field */}
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 bg-transparent text-xs text-neutral-200 placeholder:text-neutral-500 focus:outline-none sm:text-sm"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="inline-flex h-9 items-center justify-center rounded-full bg-white px-5 text-xs font-semibold text-black transition-all hover:bg-neutral-200 active:scale-95"
          >
            {isSubmitted ? "Added! ✓" : "Join Waitlist"}
          </button>
        </form>

        {/* Social Proof Avatars and Counter */}
        <div className="mt-6 flex items-center justify-center gap-2.5 text-xs text-neutral-400">
          {/* Avatar stack */}
          <div className="flex -space-x-2">
            <div
              className="size-5 rounded-full border border-neutral-900 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80)",
              }}
            />
            <div
              className="size-5 rounded-full border border-neutral-900 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80)",
              }}
            />
            <div
              className="size-5 rounded-full border border-neutral-900 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80)",
              }}
            />
            <div
              className="size-5 rounded-full border border-neutral-900 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&q=80)",
              }}
            />
          </div>

          {/* Social Proof Text */}
          <span className="text-[11px] font-normal text-neutral-400 sm:text-xs">
            Join 10,000+ already onboard
          </span>
        </div>

        {/* Return to Home link */}
        <div className="mt-8 sm:mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-500 transition-colors hover:text-white"
          >
            <span>← Return to Black Design Studio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
