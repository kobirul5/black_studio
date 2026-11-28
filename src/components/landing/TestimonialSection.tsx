const testimonials = [
  {
    quote: "As a founder, finding the right creative team for our vision was a challenge until we discovered Black design. They quickly understood our needs, worked within our budget, and delivered thoughtful, high-quality designs with impressive speed and attention to detail.",
    name: "George El Nachar",
    role: "Founder, Trainmate · Dubai, United Arab Emirates",
    image: "photo-1500648767791-00dcc994a43e",
  },
];

export default function TestimonialSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Testimonial</p>
          <h2 className="display-heading mt-4">What Makes Black design Different?<br />Discover what our clients have to say.</h2>
        </div>
        <div className="hidden gap-2 sm:flex" aria-hidden="true">
          <span className="carousel-control">←</span>
          <span className="carousel-control carousel-control-active">→</span>
        </div>
      </div>
      <div className="mt-9 grid gap-4">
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
