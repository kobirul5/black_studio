const values = [
  { number: "01", title: "Quality Partnership", body: "We are an award winning brand design and development agency in world. We are an award winning brand design and development agency in world" },
  { number: "02", title: "Quality Partnership", body: "We are an award winning brand design and development agency in world. We are an award winning brand design and development agency in world" },
  { number: "03", title: "Quality Partnership", body: "We are an award winning brand design and development agency in world. We are an award winning brand design and development agency in world" },
];

export default function ValuesSection() {
  return (
    <section className="bg-[#f3f3f1]" id="studio">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-[.75fr_1.25fr] lg:px-12">
        <div>
          <p className="eyebrow">Why Choose Us</p>
          <h2 className="display-heading mt-4 max-w-md">Become Powerful Digital Experiences</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-500">Explore a selection of projects where strategy, creativity, and thoughtful design come together to help ambitious brands stand out and grow.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {values.map((value) => (
            <article className="rounded-2xl bg-white p-5 sm:p-6" key={value.number}>
              <span className="eyebrow text-neutral-400">{value.number} / Principle</span>
              <h3 className="mt-10 text-lg font-medium tracking-[-.04em]">{value.title}</h3>
              <p className="mt-3 text-sm leading-6 text-neutral-500">{value.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
