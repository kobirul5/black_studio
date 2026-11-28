import Image from "next/image";

const services = [
  {
    name: "Game Apps",
    image: "/appImage/game%20app.png",
    description:
      "Explore a selection of projects where strategy, creativity, and thoughtful design come together to help ambitious brands stand out and grow.",
    action: "Contact Us",
  },
  {
    name: "Mobile App",
    image: "/appImage/mobile%20app.png",
    description:
      "Explore a selection of projects where strategy, creativity, and thoughtful design come together to help ambitious brands stand out and grow.",
    action: "Contact Us",
  },
  {
    name: "Webflow Template",
    image: "/appImage/webflow%20template.png",
    description:
      "Explore a selection of projects where strategy, creativity, and thoughtful design come together to help ambitious brands stand out and grow.",
    action: "Go To Webflow",
  },
  {
    name: "Shopify Apps",
    image: "/appImage/shopify.png",
    description:
      "Explore a selection of projects where strategy, creativity, and thoughtful design come together to help ambitious brands stand out and grow.",
    action: "Go To Shopify",
  },
];

export default function ServicesSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-16 lg:px-12" id="services">
      <div className="space-y-3">
        {services.map((service) => (
          <article className="grid gap-2 md:grid-cols-2" key={service.name}>
            <div className="relative min-h-64 overflow-hidden rounded-xl sm:min-h-80">
              <Image
                alt={`${service.name} project`}
                className="object-cover"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                src={service.image}
              />
            </div>
            <div className="flex min-h-64 flex-col justify-between rounded-xl bg-[#f7f7f5] p-6 sm:min-h-80 sm:p-8 lg:p-10">
              <div>
                <p className="eyebrow">Services</p>
                <h2 className="mt-4 max-w-sm text-3xl leading-[1.05] font-medium tracking-[-.06em] sm:text-5xl">
                  {service.name}
                </h2>
              </div>
              <p className="max-w-sm self-end text-sm leading-5 text-neutral-500">
                {service.description}
              </p>
              <a className="button-dark mt-5 self-start" href="#contact">
                {service.action} <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
