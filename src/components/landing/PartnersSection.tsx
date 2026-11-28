const partners = Array.from({ length: 14 }, (_, index) => `partner-${index + 1}`);

export default function PartnersSection() {
  return (
    <section aria-label="Selected collaborators" className="border-y border-neutral-200" id="partners">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-6 sm:px-8 md:flex-row md:items-center md:gap-10 lg:px-12">
        <p className="eyebrow shrink-0 text-neutral-400">(Partners)</p>
        <div className="grid flex-1 grid-cols-2 items-center gap-x-5 gap-y-4 sm:grid-cols-4 md:grid-cols-7">
          {partners.map((partner) => (
            <span className="partner-wordmark" key={partner}>
              <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                <path d="M3 8.5c4.2-4 13.8-4 18 0M3 12c4.2-4 13.8-4 18 0M3 15.5c4.2-4 13.8-4 18 0" stroke="currentColor" strokeLinecap="round" strokeWidth="2.4" />
              </svg>
              <span>Logoipsum</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
