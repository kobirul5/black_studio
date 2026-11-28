const partners = ["Aesop", "NORTH / SOUTH", "Vanta", "Forma", "OFFSCRIPT", "Monogram", "COMMON"];

export default function PartnersSection() {
  return (
    <section aria-label="Selected collaborators" className="border-y border-neutral-200" id="partners">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-6 sm:px-8 md:flex-row md:items-center md:gap-10 lg:px-12">
        <p className="eyebrow shrink-0 text-neutral-400">Good company<br className="hidden md:block" /> we keep</p>
        <div className="grid flex-1 grid-cols-2 items-center gap-x-5 gap-y-4 sm:grid-cols-4 md:grid-cols-7">
          {partners.map((partner, index) => (
            <span className={`partner-wordmark partner-${index}`} key={partner}>{partner}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
