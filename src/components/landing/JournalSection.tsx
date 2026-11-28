const articles = [
  { date: "January 26, 2025", title: "The Psychology of Color in Branding", description: "Colors influence emotions and decisions. Here's how to use them strategically in branding.", image: "photo-1534528741775-53994a69daeb" },
  { date: "January 26, 2025", title: "Quality Partnership", description: "We are an award winning brand design and development agency in world. We are an award winning brand design and development agency in world", image: "photo-1521737711867-e3b97375f902" },
  { date: "January 26, 2025", title: "The Psychology of Color in Branding", description: "Colors influence emotions and decisions. Here's how to use them strategically in branding.", image: "photo-1534528741775-53994a69daeb" },
];

export default function JournalSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12" id="journal">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Journal</p>
          <h2 className="display-heading mt-4">Our take on design<br />and the culture</h2>
        </div>
        <div className="flex items-center gap-6">
          <p className="max-w-xs text-sm leading-6 text-neutral-500">Stay informed about our latest projects, trends, and industry insights.</p>
          <a className="button-dark shrink-0" href="#journal">See all articles</a>
        </div>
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
              <time>{article.date}</time>
            </div>
            <h3 className="mt-2 max-w-sm text-xl font-medium leading-tight tracking-[-.045em]">{article.title}</h3>
            <p className="mt-2 text-sm leading-6 text-neutral-500">{article.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
