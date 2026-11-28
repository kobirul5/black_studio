const services = [
  { number: "01", name: "Brand strategy", detail: "Positioning, naming, identity systems, and the story that holds it all together." },
  { number: "02", name: "Digital experiences", detail: "Useful, expressive websites and products made for the way people really behave." },
  { number: "03", name: "Content & campaigns", detail: "Art direction, film, and campaigns that make the right people stop and look." },
];

export default function ServicesSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12" id="services">
      <div className="grid gap-8 md:grid-cols-[.7fr_1.3fr] md:gap-14">
        <div>
          <p className="eyebrow">What we bring to the table</p>
          <h2 className="display-heading mt-4 max-w-sm">Small team.<br />Big-picture thinking.</h2>
        </div>
        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {services.map((service) => (
            <article className="grid gap-3 py-5 sm:grid-cols-[56px_1fr_1fr] sm:items-start sm:gap-5 sm:py-6" key={service.number}>
              <span className="eyebrow text-neutral-400">{service.number}</span>
              <h3 className="text-lg font-medium tracking-[-.04em] sm:text-xl">{service.name}</h3>
              <p className="max-w-sm text-sm leading-6 text-neutral-500">{service.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
