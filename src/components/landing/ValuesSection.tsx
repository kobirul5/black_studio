import Image from "next/image";

const values = [
  {
    icon: "partnership",
    title: "Quality Partnership",
    body: "We are an award winning brand design and development agency in world. We are an award winning brand design and development agency in world",
  },
  {
    icon: "creative",
    title: "Quality Partnership",
    body: "We are an award winning brand design and development agency in world. We are an award winning brand design and development agency in world",
  },
  {
    icon: "focus",
    title: "Quality Partnership",
    body: "We are an award winning brand design and development agency in world. We are an award winning brand design and development agency in world",
  },
];

function ValueIcon({ name }: { name: string }) {
  if (name === "partnership") {
    return (
      <svg aria-hidden="true" fill="currentColor" viewBox="0 0 40 40">
        <path d="M5 18a15 15 0 0 1 30 0v5a4 4 0 0 1-4 4h-5a4 4 0 0 1-4-4v-3a4 4 0 0 1 4-4h3a9 9 0 0 0-18 0h3a4 4 0 0 1 4 4v3a4 4 0 0 1-4 4h-5a4 4 0 0 1-4-4v-5Z" />
        <path d="M8 29c3 3 7 4 12 4h5a3 3 0 0 0 0-6h-5" />
      </svg>
    );
  }

  if (name === "creative") {
    return (
      <svg aria-hidden="true" fill="currentColor" viewBox="0 0 40 40">
        <path d="M22 6c-1 7-5 12-12 14 2 3 5 4 9 3-2 5-6 8-11 10 11 2 22-4 24-16-5 2-9 2-12 0 4-2 6-5 7-9l-5 3V6l-4 4-3-4Z" />
        <path d="m8 8 1.5 3L13 12.5 9.5 14 8 17l-1.5-3L3 12.5 6.5 11 8 8Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" fill="currentColor" viewBox="0 0 40 40">
      <rect x="4" y="12" width="32" height="16" rx="8" />
      <circle cx="25" cy="20" r="6" fill="white" />
    </svg>
  );
}

export default function ValuesSection() {
  return (
    <section className="bg-[#f3f3f1] px-5 py-10 sm:px-8 sm:py-16 lg:px-12" id="studio">
      <div className="mx-auto max-w-[1440px]">
        <div className="why-choose-heading">
          <div>
            <p className="eyebrow">Why Choose Us</p>
            <h2 className="mt-3 max-w-2xl text-3xl leading-[1.02] font-medium tracking-[-.065em] sm:text-5xl">
              Become Powerful Digital Experiences
            </h2>
          </div>
          <p>
            Explore a selection of projects where strategy, creativity, and
            thoughtful design come together to help ambitious brands stand out
            and grow.
          </p>
        </div>

        <div className="why-choose-video">
          <Image
            alt="Cinematic creative campaign preview"
            className="object-cover"
            fill
            priority={false}
            sizes="(max-width: 768px) 100vw, 1440px"
            src="/become/1.jpg"
          />
          <span aria-hidden="true" className="why-choose-play">
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5.8c0-.8.9-1.3 1.6-.9l10 6.2a1 1 0 0 1 0 1.8l-10 6.2a1.05 1.05 0 0 1-1.6-.9V5.8Z" />
            </svg>
          </span>
        </div>

        <div className="why-choose-cards">
          {values.map((value, index) => (
            <article className="why-choose-card" key={`${value.icon}-${index}`}>
              <ValueIcon name={value.icon} />
              <div>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
