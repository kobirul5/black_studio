const values = [
  { number: "01", title: "Curiosity first", body: "We ask better questions before we rush to find answers." },
  { number: "02", title: "Made with care", body: "Details matter. The way it works matters just as much as how it looks." },
  { number: "03", title: "Better together", body: "The best work happens when everyone brings something to the table." },
];

export default function ValuesSection() {
  return (
    <section className="bg-[#f3f3f1]" id="values">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-[.75fr_1.25fr] lg:px-12">
        <div>
          <p className="eyebrow">The way we work</p>
          <h2 className="display-heading mt-4 max-w-md">What makes Black different?</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-500">Good design is a team sport. We bring the right people into the room and make space for the best idea to win.</p>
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
