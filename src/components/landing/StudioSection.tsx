export default function StudioSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12" id="studio">
      <div className="section-heading">
        <div>
          <p className="eyebrow">A little about us</p>
          <h2 className="display-heading mt-4 max-w-xl">Good work comes<br />from good people.</h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-neutral-500">
          We&apos;re an independent crew of designers, strategists, and makers.
          Curious by default, allergic to the expected, and always better
          together.
        </p>
      </div>
      <div className="studio-film mt-9">
        <div
          aria-label="A creative team collaborating in the studio"
          className="studio-film-image"
          role="img"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1800&q=90)" }}
        />
        <div className="studio-film-overlay">
          <span className="studio-play" aria-hidden="true">↗</span>
          <p className="mt-4 text-xs font-medium tracking-wide text-white/80">A thoughtful process. A little unexpected.</p>
        </div>
        <span className="absolute right-5 bottom-5 text-[10px] tracking-wide text-white/65">THE STUDIO · 01:24</span>
      </div>
    </section>
  );
}
