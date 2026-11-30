import Link from "next/link";
import { ChevronDown } from "lucide-react";
import MobileMenu from "./MobileMenu";

const navigation = [
  { label: "Home", href: "/#top", active: true },
  { label: "About", href: "/#studio", active: false },
  { label: "Service", href: "/#services", hasDropdown: true, active: false },
  { label: "Work", href: "/#work", active: false },
  { label: "Studio", href: "/#studio", active: false },
];

export default function Navbar({ isDarkPage = false }: { isDarkPage?: boolean }) {
  return (
    <header className="sticky top-0 z-50 mx-auto w-full max-w-[1440px] px-5 pt-3 pb-1 sm:px-8 lg:px-12">
      <nav
        aria-label="Main navigation"
        className={`flex h-14 w-full items-center justify-between rounded-[22px] px-4 shadow-[0_4px_24px_rgba(0,0,0,0.06)] ring-1 transition-colors sm:h-16 sm:px-6 lg:px-8 ${
          isDarkPage
            ? "border border-white/10 bg-[#161619]/90 text-white backdrop-blur-xl ring-white/5"
            : "bg-white text-black ring-black/5"
        }`}
      >
        {/* Brand Logo & Name */}
        <Link
          aria-label="Black Design Studio home"
          className={`inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
            isDarkPage ? "text-white" : "text-black"
          }`}
          href="/"
        >
          {/* Asterisk / Starburst Logo */}
          <svg
            aria-hidden="true"
            className={`size-7 shrink-0 sm:size-8 ${isDarkPage ? "text-white" : "text-black"}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            {/* 12 radial spokes for the asterisk mark */}
            <line x1="12" y1="2" x2="12" y2="6" />
            <line x1="12" y1="18" x2="12" y2="22" />
            <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
            <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
            <line x1="2" y1="12" x2="6" y2="12" />
            <line x1="18" y1="12" x2="22" y2="12" />
            <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
            <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
            <line x1="8.5" y1="3.2" x2="10" y2="6.8" />
            <line x1="14" y1="17.2" x2="15.5" y2="20.8" />
            <line x1="3.2" y1="15.5" x2="6.8" y2="14" />
            <line x1="17.2" y1="10" x2="20.8" y2="8.5" />
          </svg>

          <div className="flex flex-col leading-tight">
            <span
              className={`text-[13px] font-bold tracking-tight sm:text-sm ${
                isDarkPage ? "text-white" : "text-neutral-900"
              }`}
            >
              Black Design
            </span>
            <span
              className={`text-[9px] font-semibold tracking-wider uppercase sm:text-[10px] ${
                isDarkPage ? "text-neutral-400" : "text-neutral-500"
              }`}
            >
              STUDIO
            </span>
          </div>
        </Link>

        {/* Center Navigation Links */}
        <div className="hidden items-center gap-7 lg:gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              className={`inline-flex items-center gap-1 text-[13px] transition-colors ${
                isDarkPage
                  ? item.active
                    ? "font-bold text-white"
                    : "font-normal text-neutral-400 hover:text-white"
                  : item.active
                  ? "font-bold text-neutral-900"
                  : "font-normal text-neutral-400 hover:text-neutral-700"
              }`}
              href={item.href}
              key={item.label}
            >
              <span>{item.label}</span>
              {item.hasDropdown && (
                <ChevronDown className="size-3.5 opacity-60" strokeWidth={2} />
              )}
            </Link>
          ))}
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            className={`hidden items-center justify-center rounded-xl px-5 py-2.5 text-[12px] font-semibold transition-all sm:inline-flex ${
              isDarkPage
                ? "bg-white text-black hover:bg-neutral-200"
                : "bg-black text-white hover:bg-neutral-800 focus-visible:outline-black"
            }`}
            href="/#contact"
          >
            Contact us
          </Link>

          {/* Grid / Apps Menu Button */}
          <MobileMenu items={navigation} />
        </div>
      </nav>
    </header>
  );
}
