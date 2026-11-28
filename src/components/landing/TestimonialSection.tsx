const testimonials = [
  {
    quote: "They understood the heart of the brand before we had the words for it. The work gave us a whole new way to show up.",
    name: "Maya R.",
    role: "Founder, Common Ground",
    image: "photo-1534528741775-53994a69daeb",
  },
  {
    quote: "A rare team that can think strategically and still care deeply about every last pixel. The process felt like a proper partnership.",
    name: "Jordan L.",
    role: "Marketing Director, Offscript",
    image: "photo-1500648767791-00dcc994a43e",
  },
];

export default function TestimonialSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Kind words from good people</p>
          <h2 className="display-heading mt-4">A good partnership<br />makes good things.</h2>
        </div>
        <div className="hidden gap-2 sm:flex" aria-hidden="true">
          <span className="carousel-control">←</span>
          <span className="carousel-control carousel-control-active">→</span>
        </div>
      </div>
      <div className="mt-9 grid gap-4 md:grid-cols-2">
        {testimonials.map((item) => (
          <figure className="testimonial-card" key={item.name}>
            <span aria-hidden="true" className="text-4xl leading-none text-blue-600">“</span>
            <blockquote className="mt-4 max-w-xl text-xl leading-[1.25] tracking-[-.045em] sm:text-2xl">{item.quote}</blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <div
                aria-label={item.name}
                className="size-11 rounded-full bg-cover bg-center"
                role="img"
                style={{ backgroundImage: `url(https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=160&q=80)` }}
              />
              <span>
                <span className="block text-sm font-medium">{item.name}</span>
                <span className="mt-0.5 block text-xs text-neutral-500">{item.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
