import Link from "next/link";

const footerLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Behance", href: "https://www.behance.net/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-6 sm:px-8 sm:pt-16 lg:px-12">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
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
              Independent creative studio building thoughtful digital
              experiences and brands with a little more feeling.
            </p>
          </div>
          <div>
            <p className="eyebrow text-white/45">Explore</p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              <Link className="footer-link" href="#work">Selected work</Link>
              <Link className="footer-link" href="#services">Services</Link>
              <Link className="footer-link" href="#studio">Our studio</Link>
              <Link className="footer-link" href="#journal">Journal</Link>
            </div>
          </div>
          <div>
            <p className="eyebrow text-white/45">Find us elsewhere</p>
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
            <Link
              className="mt-5 inline-flex text-sm font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
              href="#contact"
            >
              Have a project in mind?
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-5 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Black Design Studio. Made with intention.</p>
          <a className="transition-colors hover:text-white" href="#top">
            Back to top ↑
          </a>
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
