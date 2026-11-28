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
          <div className="journal-heading-title">
            <span className="journal-label">Journal</span>
            <h2>Our take on design<br />and the culture</h2>
          </div>
          
          <p className="journal-heading-description w-54 ">
            <span className="ml-10" >Stay informed about our </span>
            <strong>latest projects</strong>
            <span>, </span>
            <strong>trends</strong>
            <span>, and </span>
            <strong>industry insights.</strong>
          </p>
          <a className="button-dark journal-heading-button" href="#journal">See all articles</a>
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
