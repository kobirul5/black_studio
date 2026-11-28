const articles = [
  { date: "January 26, 2025", title: "The Psychology of Color in Branding", description: "Colors influence emotions and decisions. Here's how to use them strategically in branding.", image: "photo-1534528741775-53994a69daeb" },
  { date: "January 26, 2025", title: "Quality Partnership", description: "We are an award winning brand design and development agency in world. We are an award winning brand design and development agency in world", image: "photo-1521737711867-e3b97375f902" },
  { date: "January 26, 2025", title: "The Psychology of Color in Branding", description: "Colors influence emotions and decisions. Here's how to use them strategically in branding.", image: "photo-1534528741775-53994a69daeb" },
];

export default function JournalSection() {
  return (
    <section className="journal-section" id="journal">
      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-8">
      <div className="journal-heading">
        <div>
          <p className="eyebrow inline-flex rounded-full border border-neutral-200 px-2 py-1">Journal</p>
          <h2 className="mt-3 text-[clamp(1.8rem,3vw,3rem)] leading-[1.02] font-medium tracking-[-.055em]">Our take on design<br />and the culture</h2>
        </div>
        <div className="journal-heading-aside">
          <p className="max-w-[230px] text-xs leading-[1.5] text-neutral-600">Stay informed about our latest projects, trends, and industry insights.</p>
          <a className="button-dark shrink-0" href="#journal">See all articles</a>
        </div>
      </div>
      <div className="journal-grid">
        {articles.map((article, index) => (
          <article className={`journal-card ${index === 1 ? "journal-card-featured" : "journal-card-compact"}`} key={`${article.title}-${index}`}>
            <div
              aria-label={article.title}
              className="journal-image"
              role="img"
              style={{ backgroundImage: `url(https://images.unsplash.com/${article.image}?auto=format&fit=crop&w=900&q=85)` }}
            />
            {index === 1 ? (
              <div className="journal-featured-copy">
                <time>{article.date}</time>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
              </div>
            ) : (
              <>
                <div className="journal-avatar" aria-hidden="true" style={{ backgroundImage: `url(https://images.unsplash.com/${article.image}?auto=format&fit=crop&w=120&q=80)` }} />
                <div className="journal-compact-copy">
                  <time>{article.date}</time>
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                </div>
              </>
            )}
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}
