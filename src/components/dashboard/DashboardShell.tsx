"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";

import { Sidebar } from "@/components/dashboard/Sidebar";
import type { DashboardRole } from "@/lib/dashboard-auth";
import { authClient } from "@/lib/auth-client";
import { Topbar } from "@/components/dashboard/Topbar";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";

export function DashboardShell({
  children,
  role,
}: Readonly<{ children: ReactNode; role: DashboardRole }>) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion() ?? false;

  console.log(role)

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setIsMobileSidebarOpen(false);

    try {
      const result = await authClient.signOut();
      if (result.error) {
        toast.error("Could not sign out", {
          description: result.error.message,
        });
        return;
      }

      toast.success("Signed out successfully");
      router.replace("/");
      router.refresh();
    } catch (error) {
      toast.error("Could not sign out", {
        description:
          error instanceof Error
            ? error.message
            : "The authentication service could not be reached.",
      });
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="mentor-dashboard flex min-h-screen w-full">
      <div
        className={`sticky top-0 hidden h-screen shrink-0 overflow-hidden py-3 pl-3 transition-[width] duration-300 ease-in-out motion-reduce:transition-none ${
          isSidebarCollapsed ? "w-[92px]" : "w-[282px]"
        } lg:block`}
      >
        <Sidebar
          role={role}
          collapsed={isSidebarCollapsed}
          variant="desktop"
          isLoggingOut={isLoggingOut}
          onLogout={handleLogout}
        />
      </div>

      <div className="min-w-0 flex-1">
        <Sheet
          open={isMobileSidebarOpen}
          onOpenChange={setIsMobileSidebarOpen}
        >
          <Topbar
            role={role}
            collapsed={isSidebarCollapsed}
            onToggleSidebar={() =>
              setIsSidebarCollapsed((isCollapsed) => !isCollapsed)
            }
          />
          <SheetContent
            side="left"
            showCloseButton={false}
            className="mentor-dashboard mentor-dashboard-portal w-[min(90vw,330px)] border-none bg-transparent p-3 shadow-none"
          >
            <SheetTitle className="sr-only">Dashboard navigation</SheetTitle>
            <SheetDescription className="sr-only">
              Choose a dashboard page.
            </SheetDescription>
            <Sidebar
              role={role}
              collapsed={false}
              variant="mobile"
              isLoggingOut={isLoggingOut}
              onLogout={handleLogout}
              onNavigate={() => setIsMobileSidebarOpen(false)}
            />
          </SheetContent>
        </Sheet>
        <motion.main
          key={pathname}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
          className="mx-auto w-full max-w-[90rem] px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}
