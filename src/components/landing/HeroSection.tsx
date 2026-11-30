import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="studio-hero mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12" id="top">
      <div className="hero-layout">
        <div className="hero-intro">
          <p className="hero-brand">© Black Design Studio</p>

          <p className="hero-intro-copy">
            <span className="font-bold" >We are an award winning</span>
            <br />
            <span className="font-bold" >brand design </span>
            and development
            <br />
            agency in world
          </p>

          <h1  >
            <span className="ml-18"></span>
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

        <div className="hero-art relative w-full">
          <Image
            alt="Black Design Studio showcase"
            className="h-auto w-full object-cover"
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 95vw, 1440px"
            src="/hero_image/hero_image.png"
          />
        </div>
      </div>
    </section>
  );
}
