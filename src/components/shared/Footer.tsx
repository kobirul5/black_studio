import Link from "next/link";

const footerLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Dribbble", href: "https://dribbble.com/" },
  { label: "Behance", href: "https://www.behance.net/" },
  { label: "Pinterest", href: "https://www.pinterest.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-6 sm:px-8 sm:pt-16 lg:px-12">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link
              className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight"
              href="/"
            >
              <span className="grid size-8 place-items-center rounded-full bg-white text-[10px] font-bold text-black">
                BD
              </span>
              Black Design Studio
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/55">
              We build Webflow templates, Shopify apps, and Fiverr services to help you grow faster online with clean, high-performance solutions.
            </p>
          </div>
          <div>
            <p className="eyebrow text-white/45">Services</p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              <Link className="footer-link" href="/services/webflow">Webflow</Link>
              <Link className="footer-link" href="/services/branding">Branding</Link>
              <Link className="footer-link" href="/services/marketing">Marketing</Link>
              <Link className="footer-link" href="/services/mobile-apps">Mobile App</Link>
            </div>
          </div>
          <div>
            <p className="eyebrow text-white/45">Quick Links</p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              <Link className="footer-link" href="/blog">Blog</Link>
              <Link className="footer-link" href="#studio">About</Link>
              <Link className="footer-link" href="/pricing">Pricing</Link>
              <Link className="footer-link" href="/careers">Careers</Link>
              <Link className="footer-link" href="#contact">Contact</Link>
              <Link className="footer-link" href="/case-studies">Case Studies</Link>
            </div>
          </div>
          <div>
            <p className="eyebrow text-white/45">Follow Us</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
              {footerLinks.map((item) => (
                <a
                  className="footer-link"
                  href={item.href}
                  key={item.label}
                  rel="noreferrer"
                  target="_blank"
                >
                  {item.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-5 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© Black Design Studio</p>
        </div>
        <Link
          aria-label="Black Design Studio home"
          className="mt-8 block overflow-hidden text-[clamp(3.2rem,14.4vw,13.4rem)] leading-[0.76] font-semibold tracking-[-0.095em] text-white"
          href="/"
        >
          Black Design<span className="text-white/35"> Studio</span>
        </Link>
      </div>
    </footer>
  );
}
