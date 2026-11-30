"use client";

import { useState } from "react";
import Link from "next/link";
import { Grid, X } from "lucide-react";

type NavigationItem = {
  label: string;
  href: string;
};

export default function MobileMenu({ items }: { items: NavigationItem[] }) {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="relative">
      <button
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="grid size-9 place-items-center rounded-xl bg-neutral-100 text-neutral-700 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:size-10"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        {isOpen ? (
          <X className="size-4 sm:size-[18px]" strokeWidth={2} />
        ) : (
          <Grid className="size-4 sm:size-[18px]" strokeWidth={2} />
        )}
      </button>
      {isOpen ? (
        <div className="absolute top-12 right-0 w-60 rounded-2xl border border-neutral-100 bg-white p-3 shadow-2xl">
          {items.map((item) => (
            <Link
              className="block rounded-xl px-4 py-2.5 text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:text-black"
              href={item.href}
              key={item.label}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className="mt-2 block rounded-xl bg-black px-4 py-2.5 text-center text-sm font-medium text-white sm:hidden"
            href="/#contact"
            onClick={closeMenu}
          >
            Contact us
          </Link>
        </div>
      ) : null}
    </div>
  );
}
