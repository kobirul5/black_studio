"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/navbar/Navbar";

export default function AppChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isCustomErrorPage = pathname === "/not-found" || pathname === "/404";

  if (isCustomErrorPage) {
    return <>{children}</>;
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
