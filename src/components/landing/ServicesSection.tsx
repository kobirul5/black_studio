const services = [
  { name: "Game Apps", detail: "Explore a selection of projects where strategy, creativity, and thoughtful design come together to help ambitious brands stand out and grow." },
  { name: "Mobile App", detail: "Explore a selection of projects where strategy, creativity, and thoughtful design come together to help ambitious brands stand out and grow." },
  { name: "Webflow Template", detail: "Explore a selection of projects where strategy, creativity, and thoughtful design come together to help ambitious brands stand out and grow." },
  { name: "Shopify Apps", detail: "Explore a selection of projects where strategy, creativity, and thoughtful design come together to help ambitious brands stand out and grow." },
];

export default function ServicesSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12" id="services">
      <div className="grid gap-8 md:grid-cols-[.7fr_1.3fr] md:gap-14">
        <div>
          <p className="eyebrow">Services</p>
        </div>
        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {services.map((service) => (
            <article className="grid gap-3 py-5 sm:grid-cols-[56px_1fr_1fr] sm:items-start sm:gap-5 sm:py-6" key={service.name}>
              <span className="eyebrow text-neutral-400">Services</span>
              <h3 className="text-lg font-medium tracking-[-.04em] sm:text-xl">{service.name}</h3>
              <p className="max-w-sm text-sm leading-6 text-neutral-500">{service.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
