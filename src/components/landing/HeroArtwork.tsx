type HeroArtworkProps = {
  idPrefix: string;
};

const ribbons = [-150, -125, -100, -75, -50, -25, 0, 25, 50, 75, 100, 125, 150];

export default function HeroArtwork({ idPrefix }: HeroArtworkProps) {
  const gradientId = `${idPrefix}-ribbon-gradient`;
  const glowId = `${idPrefix}-background-glow`;

  return (
    <svg
      aria-hidden="true"
      className="hero-artwork"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1440 620"
    >
      <defs>
        <linearGradient id={gradientId} x1="120" x2="1300" y1="560" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#31D7FF" />
          <stop offset=".3" stopColor="#1685FF" />
          <stop offset=".62" stopColor="#123BFF" />
          <stop offset="1" stopColor="#07105A" />
        </linearGradient>
        <radialGradient id={glowId} cx="0" cy="0" r="1" gradientTransform="matrix(850 380 -390 870 270 610)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#064CFF" stopOpacity=".88" />
          <stop offset="1" stopColor="#02051D" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M0 0h1440v620H0z" fill="#03041F" />
      <path d="M0 0h1440v620H0z" fill={`url(#${glowId})`} />

      {ribbons.map((offset) => (
        <g key={offset} transform={`translate(0 ${offset})`}>
          <path
            d="M-100 635C95 568 176 205 360 157c165-43 239 338 420 333 203-6 267-340 760-486"
            opacity=".36"
            stroke={`url(#${gradientId})`}
            strokeWidth="21"
          />
          <path
            d="M-100 635C95 568 176 205 360 157c165-43 239 338 420 333 203-6 267-340 760-486"
            stroke={`url(#${gradientId})`}
            strokeWidth="9"
          />
          <path
            d="M-100 629C95 562 176 199 360 151c165-43 239 338 420 333 203-6 267-340 760-486"
            opacity=".7"
            stroke="#8CEBFF"
            strokeWidth="1.5"
          />
        </g>
      ))}
      <path d="M0 480c148-65 204-294 362-326 113-23 169 111 233 237L0 620V480Z" fill={`url(#${gradientId})`} opacity=".24" />
    </svg>
  );
}
