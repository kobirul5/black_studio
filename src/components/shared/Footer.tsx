import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-7 sm:px-6 sm:pt-16 lg:px-8">
        <div className="border-b border-footer-foreground/15 pb-10">
          <div className="max-w-sm">
            <Link
              aria-label="Gadget Grove home"
              className="group inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              href="/"
            >
              <span className="text-xl font-semibold tracking-tight">
                Gadget <span className="text-primary">Grove</span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-6 text-footer-foreground/65">
              Thoughtful tech, carefully picked. Find the everyday essentials
              that make work, play, and everything in between a little better.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs text-footer-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p>Gadget Grove. Made for the curious.</p>
          <p className="inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-primary" />
            Good tech. Good feeling.
          </p>
        </div>
      </div>
    </footer>
  );
}
