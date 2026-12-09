"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

import { Sidebar } from "@/components/dashboard/Sidebar";
import type { DashboardRole } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";

const role: DashboardRole = "tutor";

export default function DashboardLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <div className="flex min-h-screen w-full bg-background">
      <div
        className={`sticky top-0 hidden h-screen shrink-0 overflow-hidden transition-[width] duration-300 ease-in-out motion-reduce:transition-none lg:block ${
          isSidebarCollapsed ? "w-[76px]" : "w-[264px]"
        }`}
      >
        <Sidebar
          role={role}
          collapsed={isSidebarCollapsed}
          variant="desktop"
        />
      </div>

      <div className="min-w-0 flex-1">
        <Topbar
          role={role}
          collapsed={isSidebarCollapsed}
          onToggleSidebar={() =>
            setIsSidebarCollapsed((isCollapsed) => !isCollapsed)
          }
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        />
        <motion.main
          key={pathname}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
          className="w-full px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
        >
          {children}
        </motion.main>
      </div>

      <Sheet
        open={isMobileSidebarOpen}
        onOpenChange={setIsMobileSidebarOpen}
      >
        <SheetContent
          side="left"
          showCloseButton={false}
          className="w-[min(88vw,320px)] border-r border-border bg-card p-0"
        >
          <SheetTitle className="sr-only">Dashboard navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Choose a dashboard page.
          </SheetDescription>
          <Sidebar
            role={role}
            collapsed={false}
            variant="mobile"
            onNavigate={() => setIsMobileSidebarOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
}
