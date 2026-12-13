"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  House,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  UserRound,
} from "lucide-react";

import { UserAvatar } from "@/components/auth/UserAvatar";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { SheetTrigger } from "@/components/ui/sheet";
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
};

export function Topbar({
  role,
  collapsed,
  onToggleSidebar,
}: TopbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const pageTitle = pageTitles[pathname] ?? "Dashboard";
  const roleLabel = roleLabels[role];
  const user = session?.user;
  const userName = user?.name || "Your account";

  return (
    <header className="sticky top-3 z-30 mx-4 mt-3 flex min-h-[72px] items-center justify-between gap-3 rounded-[1.75rem] border border-border/80 bg-card/88 px-3 py-2 shadow-[0_18px_45px_color-mix(in_oklch,var(--mentor-deep)_9%,transparent)] backdrop-blur-xl sm:mx-6 sm:px-4 lg:mx-8">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="hidden size-10 shrink-0 rounded-full border border-border/80 bg-background/80 shadow-sm hover:bg-secondary lg:inline-flex"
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
        <SheetTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-10 shrink-0 rounded-full border border-border/80 bg-background/80 shadow-sm hover:bg-secondary lg:hidden"
              aria-label="Open dashboard navigation"
            />
          }
        >
          <Menu className="size-[18px]" aria-hidden="true" />
        </SheetTrigger>

        <div className="min-w-0">
          <h1 className="truncate text-base font-bold tracking-tight text-foreground sm:text-lg">
            {pageTitle}
          </h1>
          <p className="hidden text-xs font-medium text-muted-foreground sm:block">
            {roleLabel} workspace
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
                className="h-11 gap-2 rounded-full border border-border/80 bg-background/80 px-1.5 shadow-sm hover:bg-secondary sm:gap-2.5 sm:px-2"
              />
            }
          >
            <span className="hidden text-right sm:block">
              <span className="block text-sm leading-5 font-semibold text-foreground">
                {userName}
              </span>
              <span className="block text-[11px] leading-4 text-muted-foreground">
                {roleLabel}
              </span>
            </span>
            {isPending ? (
              <Skeleton className="size-9 rounded-full" />
            ) : (
              <UserAvatar
                user={{ name: userName, image: user?.image }}
                className="size-9"
              />
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className="mentor-dashboard min-w-64 rounded-[1.5rem] border border-border bg-popover p-2 shadow-2xl"
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="px-3 py-2.5">
                <span className="block text-sm font-bold text-foreground">
                  {userName}
                </span>
                <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                  {user?.email ?? ""}
                </span>
                <Badge
                  variant="outline"
                  className="mt-2 h-6 rounded-full border-primary/20 bg-accent/45 px-2.5 font-bold text-accent-foreground"
                >
                  {roleLabel}
                </Badge>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="h-10 cursor-pointer rounded-full px-3 font-semibold"
              onClick={() => router.push("/dashboard/profile")}
            >
              <UserRound className="size-4" aria-hidden="true" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem
              className="h-10 cursor-pointer rounded-full px-3 font-semibold"
              onClick={() => router.push("/")}
            >
              <House className="size-4" aria-hidden="true" />
              Home
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
