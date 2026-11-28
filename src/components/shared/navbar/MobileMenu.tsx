"use client";

import { useState } from "react";
import Link from "next/link";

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
    <div className="relative md:hidden">
      <button
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="grid size-7 place-items-center rounded-full border border-neutral-200 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <span aria-hidden="true">{isOpen ? "×" : "☰"}</span>
      </button>
      {isOpen ? (
        <div className="absolute top-12 right-0 w-56 rounded-2xl border border-neutral-200 bg-white p-3 shadow-xl">
          {items.map((item) => (
            <Link
              className="block rounded-xl px-4 py-3 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-black"
              href={item.href}
              key={item.label}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className="mt-2 block rounded-xl bg-black px-4 py-3 text-sm font-medium text-white"
            href="#contact"
            onClick={closeMenu}
          >
            Start a project ↗
          </Link>
        </div>
      ) : null}
    </div>
  );
}
