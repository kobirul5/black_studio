import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link
          aria-label="Gadget Grove home"
          className="col-start-1 row-start-1 inline-flex w-fit items-center gap-1.5 rounded-lg text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:gap-2"
          href="/"
        >
          <span className="text-sm font-semibold tracking-tight sm:text-lg">
            Gadget <span className="text-primary">Grove</span>
          </span>
        </Link>

      </nav>
    </header>
  );
}
