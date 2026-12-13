"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgress } from "@/components/shared/ScrollProgress";

export default function PublicLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();

  return (
    <div className="mentor-public min-h-screen">
      <Navbar showProgress={false} />
      <ScrollProgress />
      <main
        key={pathname}
        className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300 motion-reduce:animate-none"
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
