"use client";

import { useState } from "react";
import Link from "next/link";

const articles = [
  { date: "January 26, 2025", title: "The Psychology of Color in Branding", description: "Colors influence emotions and decisions. Here's how to use them strategically in branding.", image: "photo-1534528741775-53994a69daeb" },
  { date: "January 26, 2025", title: "Quality Partnership", description: "We are an award winning brand design and development agency in world. We are an award winning brand design and development agency in world", image: "photo-1521737711867-e3b97375f902" },
  { date: "January 26, 2025", title: "The Psychology of Color in Branding", description: "Colors influence emotions and decisions. Here's how to use them strategically in branding.", image: "photo-1534528741775-53994a69daeb" },
];

export default function JournalSection() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className="journal-section" id="journal">
      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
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
          <Link className="button-dark journal-heading-button" href="/journal">See all articles</Link>
        </div>
        <div
          className="journal-grid"
          data-active={activeIndex}
          onMouseLeave={() => setActiveIndex(1)}
        >
          {articles.map((article, index) => {
            const isFeatured = activeIndex === index;

            return (
              <article
                className={`journal-card ${isFeatured ? "journal-card-featured" : "journal-card-compact"}`}
                key={`${article.title}-${index}`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                tabIndex={0}
                role="button"
                aria-pressed={isFeatured}
              >
                {/* Single image that smoothly expands from avatar size to full card on hover */}
                <div
                  aria-label={article.title}
                  className="journal-avatar"
                  role="img"
                  style={{
                    backgroundImage: `url(https://images.unsplash.com/${article.image}?auto=format&fit=crop&w=900&q=85)`,
                  }}
                />

                {/* Compact text copy */}
                <div
                  className="journal-compact-copy"
                  style={{
                    opacity: isFeatured ? 0 : 1,
                    pointerEvents: isFeatured ? "none" : "auto",
                    transform: isFeatured ? "translateY(8px)" : "translateY(0)",
                  }}
                >
                  <time>{article.date}</time>
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                </div>

                {/* Featured / Active text copy */}
                <div
                  className="journal-featured-copy"
                  style={{
                    opacity: isFeatured ? 1 : 0,
                    pointerEvents: isFeatured ? "auto" : "none",
                    transform: isFeatured ? "translateY(0)" : "translateY(8px)",
                  }}
                >
                  <time>{article.date}</time>
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                  <Link
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-white underline mt-2"
                    href={`/journal/${encodeURIComponent(article.title.toLowerCase().replace(/\s+/g, "-"))}`}
                  >
                    Read article ↗
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
