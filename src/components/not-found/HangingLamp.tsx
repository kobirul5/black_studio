"use client";

export default function HangingLamp() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-35 flex h-[900px] justify-center overflow-visible">
      {/* 
        Single Unified Pendulum Assembly:
        The wire, lamp fixture, and downward light beam are ALL children of this assembly.
        They share the exact same transform matrix and swing together in 100% perfect physical sync.
      */}
      <div className="lamp-pendulum-assembly relative flex flex-col items-center">
        {/* Top ceiling wire */}
        <div className="h-20 w-[1.5px] bg-gradient-to-b from-neutral-800 via-neutral-500 to-neutral-400 sm:h-24" />

        {/* Lamp Fixture matching reference image */}
        <div className="relative -mt-0.5 z-10 flex flex-col items-center">
          {/* Top socket cap */}
          <div className="h-2.5 w-4 rounded-t-sm bg-gradient-to-r from-neutral-700 via-neutral-400 to-neutral-800" />

          {/* Lamp cone shade */}
          <div className="relative">
            <svg
              className="h-20 w-36 drop-shadow-[0_16px_32px_rgba(0,0,0,0.9)] sm:h-24 sm:w-44"
              viewBox="0 0 160 85"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Outer shade realistic metallic finish */}
                <linearGradient id="shade-metal" x1="20" y1="0" x2="140" y2="70" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#484a4d" />
                  <stop offset="25%" stopColor="#2c2d30" />
                  <stop offset="50%" stopColor="#1e1f21" />
                  <stop offset="75%" stopColor="#2a2b2e" />
                  <stop offset="100%" stopColor="#151617" />
                </linearGradient>

                {/* Subtle highlight sheen across the cone */}
                <linearGradient id="shade-sheen" x1="70" y1="0" x2="95" y2="75" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                  <stop offset="50%" stopColor="rgba(255,255,255,0.08)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>

                {/* Inner illuminated rim gradient */}
                <linearGradient id="rim-glow" x1="10" y1="70" x2="150" y2="82" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#fffaeb" />
                  <stop offset="40%" stopColor="#ffffff" />
                  <stop offset="70%" stopColor="#fff8e7" />
                  <stop offset="100%" stopColor="#eedcb3" />
                </linearGradient>

                {/* Bulb warm glow */}
                <radialGradient id="bulb-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="40%" stopColor="#fff7e0" />
                  <stop offset="85%" stopColor="#e2b96f" />
                  <stop offset="100%" stopColor="#7a5518" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Conical Lamp Shade */}
              <path
                d="M 68 8 L 92 8 L 152 72 Q 80 82 8 72 Z"
                fill="url(#shade-metal)"
              />
              <path
                d="M 68 8 L 92 8 L 152 72 Q 80 82 8 72 Z"
                fill="url(#shade-sheen)"
              />

              {/* Lower Oval Opening */}
              <ellipse
                cx="80"
                cy="72"
                rx="71"
                ry="10"
                fill="#18181a"
                stroke="#2a2a2e"
                strokeWidth="1.2"
              />

              {/* Inner glowing lip matching reference */}
              <path
                d="M 12 73 Q 80 83 148 73 Q 80 80 12 73 Z"
                fill="url(#rim-glow)"
                opacity="0.95"
              />

              {/* Central bulb element */}
              <ellipse
                cx="80"
                cy="70"
                rx="9"
                ry="4"
                fill="url(#bulb-glow)"
              />
            </svg>

            {/* Glowing inner aperture highlight strictly at the bottom */}
            <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2">
              <div className="h-1.5 w-14 rounded-full bg-white opacity-95 blur-[2px]" />
              <div className="absolute -inset-1 rounded-full bg-amber-100/40 blur-[4px]" />
            </div>
          </div>
        </div>

        {/* 
          Downward Volumetric Light Beam:
          Physically connected to the bottom of the lamp fixture inside the same assembly.
          Moves and swings 100% in lockstep with the lamp — never stationary.
          Uses layered soft blurred gradients that spread downward from the lamp mouth.
        */}
        <div className="relative -mt-1 pointer-events-none flex flex-col items-center">
          {/* Layer 1: Wide soft atmospheric spread */}
          <div
            className="absolute top-0 h-[640px] w-[620px] sm:h-[720px] sm:w-[780px]"
            style={{
              clipPath: "polygon(40% 0%, 60% 0%, 100% 100%, 0% 100%)",
              background:
                "linear-gradient(180deg, rgba(255, 255, 255, 0.42) 0%, rgba(255, 250, 240, 0.22) 22%, rgba(255, 245, 230, 0.08) 54%, rgba(255, 245, 225, 0.02) 80%, rgba(17, 17, 19, 0) 100%)",
              filter: "blur(28px)",
              mixBlendMode: "screen",
            }}
          />

          {/* Layer 2: Main visible conical light beam */}
          <div
            className="absolute top-0 h-[620px] w-[500px] sm:h-[680px] sm:w-[620px]"
            style={{
              clipPath: "polygon(42% 0%, 58% 0%, 96% 100%, 4% 100%)",
              background:
                "linear-gradient(180deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 252, 245, 0.38) 20%, rgba(255, 248, 235, 0.15) 50%, rgba(255, 248, 235, 0.03) 78%, rgba(17, 17, 19, 0) 100%)",
              filter: "blur(14px)",
              mixBlendMode: "screen",
            }}
          />

          {/* Layer 3: Intense inner core beam */}
          <div
            className="absolute top-0 h-[500px] w-[340px] sm:h-[560px] sm:w-[420px]"
            style={{
              clipPath: "polygon(44% 0%, 56% 0%, 88% 100%, 12% 100%)",
              background:
                "linear-gradient(180deg, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.50) 18%, rgba(255, 252, 245, 0.20) 44%, rgba(255, 250, 240, 0.04) 75%, rgba(17, 17, 19, 0) 100%)",
              filter: "blur(8px)",
              mixBlendMode: "screen",
            }}
          />

          {/* Layer 4: Glowing aperture bloom right at the lamp opening */}
          <div
            className="absolute -top-1 h-3 w-28 rounded-full bg-white opacity-95 blur-[2px]"
          />
        </div>
      </div>
    </div>
  );
}
