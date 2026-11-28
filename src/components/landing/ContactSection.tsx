import HeroArtwork from "./HeroArtwork";

export default function ContactSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 lg:px-12" id="contact">
      <div className="grid overflow-hidden rounded-[24px] bg-[#f0f0ee] md:grid-cols-2">
        <div className="flex flex-col items-start justify-center p-7 sm:p-12 lg:p-16">
          <p className="eyebrow">© Black Design Studio</p>
          <h2 className="mt-5 max-w-lg text-4xl leading-[.98] font-medium tracking-[-.07em] sm:text-6xl">
            Building Stronger Brands Together
          </h2>
          <a className="button-dark mt-8" href="mailto:hello@blackdesign.studio">
            Contact us
          </a>
        </div>
        <div className="hero-art min-h-64 md:min-h-[420px]" aria-hidden="true">
          <HeroArtwork idPrefix="contact-hero" />
        </div>
      </div>
    </section>
  );
}
