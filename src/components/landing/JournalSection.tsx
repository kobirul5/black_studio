const articles = [
  { category: "Perspective", date: "05.18.25", title: "A little less noise. A lot more meaning.", image: "photo-1497366811353-6870744d04b2" },
  { category: "Process", date: "04.02.25", title: "Good collaboration is a design tool.", image: "photo-1521737711867-e3b97375f902" },
  { category: "Culture", date: "02.14.25", title: "What happens when brands make room to play?", image: "photo-1531058020387-3be344556be6" },
];

export default function JournalSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12" id="journal">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Notes from the studio</p>
          <h2 className="display-heading mt-4">A few thoughts,<br />now and then.</h2>
        </div>
        <a className="text-link" href="#contact">Start a conversation <span aria-hidden="true">↗</span></a>
      </div>
      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <article className="journal-card" key={article.title}>
            <div
              aria-label={article.title}
              className="journal-image"
              role="img"
              style={{ backgroundImage: `url(https://images.unsplash.com/${article.image}?auto=format&fit=crop&w=900&q=85)` }}
            />
            <div className="flex items-center justify-between pt-4 text-[10px] text-neutral-400">
              <span className="eyebrow">{article.category}</span>
              <time>{article.date}</time>
            </div>
            <h3 className="mt-2 max-w-sm text-xl font-medium leading-tight tracking-[-.045em]">{article.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
