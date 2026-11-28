const firstRow = [
  { name: "Logoipsum", mark: "wave" },
  { name: "Logoipsum", mark: "bars" },
  { name: "Logoipsum", mark: "stack" },
  { name: "Logoipsum", mark: "wave" },
  { name: "Logoipsum", mark: "sound" },
  { name: "Logoipsum", mark: "stack" },
];

const secondRow = [
  { name: "Logoipsum", mark: "monogram" },
  { name: "Logoipsum", mark: "wave" },
  { name: "Logoipsum", mark: "triangle" },
  { name: "Logoipsum", mark: "stack" },
  { name: "Logoipsum", mark: "swoosh" },
  { name: "Logoipsum", mark: "wave" },
  { name: "Logoipsum", mark: "sound" },
];

type PartnerLogo = (typeof firstRow)[number] | (typeof secondRow)[number];

function LogoMark({ variant }: { variant: PartnerLogo["mark"] }) {
  return (
    <svg aria-hidden="true" className={`partner-mark partner-mark-${variant}`} viewBox="0 0 32 32">
      {variant === "wave" && (
        <>
          <path d="M3 11c5-5 21-5 26 0M3 16c5-5 21-5 26 0M3 21c5-5 21-5 26 0" />
          <circle cx="7" cy="25" r="2" />
        </>
      )}
      {variant === "bars" && (
        <>
          <path d="M5 8h22M8 13h16M11 18h10M14 23h4" />
          <circle cx="16" cy="27" r="2" />
        </>
      )}
      {variant === "stack" && (
        <>
          <path d="M5 7h22l-3 5H8L5 7Zm2 9h18l-3 5H10l-3-5Zm3 9h12l-2 4h-8l-2-4Z" />
        </>
      )}
      {variant === "sound" && (
        <>
          <path d="M7 12v8M11 8v16M15 5v22M19 9v14M23 12v8M27 14v4" />
        </>
      )}
      {variant === "monogram" && (
        <>
          <path d="M5 8h22v5H10v4h13v5H10v3h17v4H5V8Z" />
          <path d="M5 8 10 3h17v5" />
        </>
      )}
      {variant === "triangle" && (
        <>
          <path d="m16 4 14 24H2L16 4Z" />
          <path className="partner-mark-cutout" d="m16 14 5 9H11l5-9Z" />
        </>
      )}
      {variant === "swoosh" && (
        <>
          <path d="M3 20c8 2 13-1 18-8l-3 9c-2 6-10 7-15 3l8-1c-4 0-6-1-8-3Z" />
          <circle cx="25" cy="8" r="3" />
        </>
      )}
    </svg>
  );
}

function LogoCard({ logo }: { logo: PartnerLogo }) {
  return (
    <div className="partner-logo-card">
      <LogoMark variant={logo.mark} />
      <span>{logo.name}</span>
    </div>
  );
}

function LogoMarquee({
  logos,
  row,
}: {
  logos: PartnerLogo[];
  row: "top" | "bottom";
}) {
  return (
    <div aria-label={`${row} row of partner logos`} className={`partner-marquee partner-marquee-${row}`}>
      <div className="partner-marquee-track">
        {[0, 1].map((copy) => (
          <div
            aria-hidden={copy === 1}
            className="partner-marquee-group"
            key={copy}
          >
            {logos.map((logo, index) => (
              <LogoCard key={`${copy}-${index}`} logo={logo} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PartnersSection() {
  return (
    <section aria-label="Selected collaborators" className="partners-section" id="partners">
      <div className="partners-heading">
        <p>(Partners)</p>
        <span aria-hidden="true">•</span>
        <p>2011–2020</p>
      </div>
      <LogoMarquee logos={firstRow} row="top" />
      <LogoMarquee logos={secondRow} row="bottom" />
    </section>
  );
}
