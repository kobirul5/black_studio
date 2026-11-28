import Link from "next/link";
import MobileMenu from "./MobileMenu";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Journal", href: "#journal" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur-xl" id="top">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-2 sm:h-16 sm:px-8 lg:px-12"
      >
        <Link
          aria-label="Black Design Studio home"
          className="inline-flex items-center gap-1.5 rounded-sm text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 sm:gap-2.5"
          href="/"
        >
          <span className="grid size-6 place-items-center rounded-full bg-black text-[8px] font-bold tracking-tight text-white sm:size-8 sm:text-[10px]">
            BD
          </span>
          <span className="text-[10px] font-semibold tracking-[-0.04em] sm:text-sm">
            Black Design Studio
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              className="text-[12px] font-medium text-neutral-500 transition-colors hover:text-black"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          className="hidden items-center gap-2 rounded-full bg-black px-5 py-3 text-[11px] font-semibold text-white transition-colors hover:bg-blue-700 sm:inline-flex"
          href="#contact"
        >
          Start a project <span aria-hidden="true">↗</span>
        </Link>

        <MobileMenu items={navigation} />
      </nav>
    </header>
  );
}
