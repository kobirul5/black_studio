"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/navbar/Navbar";

// Known valid main-page anchor routes or paths
const isMainPagePath = (path: string | null) => {
  if (!path) return true;
  return path === "/" || path === "";
};

export default function AppChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const is404 = !isMainPagePath(pathname);

  useEffect(() => {
    if (is404) {
      document.documentElement.style.backgroundColor = "#111113";
      document.body.style.backgroundColor = "#111113";
    } else {
      document.documentElement.style.backgroundColor = "";
      document.body.style.backgroundColor = "";
    }
  }, [is404]);

  if (is404) {
    return (
      <div className="flex min-h-screen flex-col bg-[#111113]">
        <Navbar isDarkPage={true} />
        <main className="flex-1">{children}</main>
      </div>
    );
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
