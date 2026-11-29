import Link from "next/link";
import HeroArtwork from "./HeroArtwork";

export default function HeroSection() {
  return (
    <section className="studio-hero mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12" id="top">
      <div className="hero-layout">
        <div className="hero-intro">
          <p className="hero-brand">© Black Design Studio</p>

          <p className="hero-intro-copy">
            We are an award winning
            <br />
            brand design and development
            <br />
            agency in world
          </p>

          <h1>
            Where Bold Ideas
            <br />
            Become Powerful Digital
            <br />
            Experiences
          </h1>

          <Link className="hero-contact" href="#contact">
            Contact us
          </Link>

          <a
            aria-label="Scroll to our services"
            className="hero-scroll"
            href="#services"
          >
            <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="hero-art">
          <HeroArtwork idPrefix="main-hero" />
        </div>
      </div>
    </section>
  );
}
