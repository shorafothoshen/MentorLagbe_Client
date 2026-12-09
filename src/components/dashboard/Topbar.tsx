"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";

import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import type { DashboardRole } from "./Sidebar";

const pageTitles: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/student": "Overview",
  "/dashboard/student/my-applications": "My Applications",
  "/dashboard/student/saved-tuitions": "Saved Tuitions",
  "/dashboard/tutor": "Overview",
  "/dashboard/tutor/post-tuition": "Post Tuition",
  "/dashboard/tutor/my-tuitions": "My Tuitions",
  "/dashboard/tutor/applicants": "Applicants",
  "/dashboard/admin": "Overview",
  "/dashboard/admin/users": "Users",
  "/dashboard/admin/tuitions": "Tuitions",
  "/dashboard/admin/transactions": "Transactions",
  "/dashboard/profile": "Profile",
};

const roleLabels: Record<DashboardRole, string> = {
  student: "Student",
  tutor: "Tutor",
  admin: "Admin",
};

type TopbarProps = {
  role: DashboardRole;
  collapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileSidebar: () => void;
};

export function Topbar({
  role,
  collapsed,
  onToggleSidebar,
  onOpenMobileSidebar,
}: TopbarProps) {
  const [isSigningOut, setIsSigningOut] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const pageTitle = pageTitles[pathname] ?? "Dashboard";
  const roleLabel = roleLabels[role];

  const signOut = async () => {
    setIsSigningOut(true);
    try {
      const result = await authClient.signOut();
      if (result.error) {
        toast.error("Could not sign out", {
          description: result.error.message,
        });
        return;
      }

      router.replace("/sign-in");
      router.refresh();
    } catch (error) {
      toast.error("Could not sign out", {
        description:
          error instanceof Error
            ? error.message
            : "The authentication service could not be reached.",
      });
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-3 border-b border-border/80 bg-background/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="hidden size-10 shrink-0 rounded-xl lg:inline-flex"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={onToggleSidebar}
        >
          {collapsed ? (
            <PanelLeftOpen className="size-[18px]" aria-hidden="true" />
          ) : (
            <PanelLeftClose className="size-[18px]" aria-hidden="true" />
          )}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-10 shrink-0 rounded-xl lg:hidden"
          aria-label="Open dashboard navigation"
          onClick={onOpenMobileSidebar}
        >
          <Menu className="size-[18px]" aria-hidden="true" />
        </Button>

        <div className="min-w-0">
          <h1 className="truncate text-base font-bold tracking-tight text-foreground sm:text-lg">
            {pageTitle}
          </h1>
          <p className="hidden text-xs text-muted-foreground sm:block">
            {roleLabel} dashboard
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <ThemeToggle />
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                aria-label="Open account menu"
                className="h-11 gap-2 rounded-xl px-1.5 sm:gap-2.5 sm:px-2"
              />
            }
          >
            <span className="hidden text-right sm:block">
              <span className="block text-sm leading-5 font-semibold text-foreground">
                Demo User
              </span>
              <span className="block text-[11px] leading-4 text-muted-foreground">
                {roleLabel}
              </span>
            </span>
            <Avatar className="size-9 bg-primary/10 text-primary">
              <AvatarFallback className="bg-primary/10 text-xs font-bold text-primary">
                DU
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className="min-w-60 rounded-2xl border border-border bg-popover p-1.5 shadow-xl"
          >
            <DropdownMenuLabel className="px-3 py-2.5">
              <span className="block text-sm font-bold text-foreground">
                Demo User
              </span>
              <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                hello@example.com
              </span>
              <Badge
                variant="outline"
                className="mt-2 h-6 rounded-full border-primary/20 bg-primary/5 px-2.5 text-primary"
              >
                {roleLabel}
              </Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="h-10 cursor-pointer rounded-xl px-3"
              onClick={() => router.push("/dashboard/profile")}
            >
              <UserRound className="size-4" aria-hidden="true" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              className="h-10 cursor-pointer rounded-xl px-3"
              disabled={isSigningOut}
              onClick={signOut}
            >
              <LogOut className="size-4" aria-hidden="true" />
              {isSigningOut ? "Signing out..." : "Sign out"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
