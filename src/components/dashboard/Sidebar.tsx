"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  BookOpen,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  ReceiptText,
  UsersRound,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { Button } from "@/components/ui/Button";

export type DashboardRole = "student" | "tutor" | "admin";

type NavItem = {
  label: string;
  href: string;
  Icon: LucideIcon;
};

const navigationByRole: Record<
  DashboardRole,
  { heading: string; items: NavItem[] }
> = {
  student: {
    heading: "Student space",
    items: [
      {
        label: "Overview",
        href: "/dashboard/student",
        Icon: LayoutDashboard,
      },
      {
        label: "My Applications",
        href: "/dashboard/student/my-applications",
        Icon: ClipboardList,
      },
      {
        label: "Saved Tuitions",
        href: "/dashboard/student/saved-tuitions",
        Icon: Bookmark,
      },
    ],
  },
  tutor: {
    heading: "Tutor space",
    items: [
      {
        label: "Overview",
        href: "/dashboard/tutor",
        Icon: LayoutDashboard,
      },
      {
        label: "Post Tuition",
        href: "/dashboard/tutor/post-tuition",
        Icon: PlusCircle,
      },
      {
        label: "My Tuitions",
        href: "/dashboard/tutor/my-tuitions",
        Icon: BookOpen,
      },
      {
        label: "Applicants",
        href: "/dashboard/tutor/applicants",
        Icon: UsersRound,
      },
    ],
  },
  admin: {
    heading: "Administration",
    items: [
      {
        label: "Overview",
        href: "/dashboard/admin",
        Icon: LayoutDashboard,
      },
      { label: "Users", href: "/dashboard/admin/users", Icon: UsersRound },
      { label: "Tuitions", href: "/dashboard/admin/tuitions", Icon: BookOpen },
      {
        label: "Transactions",
        href: "/dashboard/admin/transactions",
        Icon: ReceiptText,
      },
    ],
  },
};

type SidebarProps = {
  role: DashboardRole;
  collapsed: boolean;
  variant: "desktop" | "mobile";
  isLoggingOut: boolean;
  onLogout: () => void;
  onNavigate?: () => void;
};

export function Sidebar({
  role,
  collapsed,
  variant,
  isLoggingOut,
  onLogout,
  onNavigate,
}: SidebarProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion() ?? false;
  const { heading, items } = navigationByRole[role];
  const activeHref = items
    .filter(
      ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
    )
    .sort((first, second) => second.href.length - first.href.length)[0]?.href;

  const renderNavItem = ({ label, href, Icon }: NavItem) => {
    const active = activeHref === href;

    return (
      <Link
        key={href}
        href={href}
        onClick={onNavigate}
        title={collapsed ? label : undefined}
        aria-label={collapsed ? label : undefined}
        aria-current={active ? "page" : undefined}
        className={`group relative flex h-12 items-center gap-3 rounded-full px-3 text-sm font-semibold transition-all duration-150 motion-reduce:transition-none ${
          collapsed ? "justify-center px-0" : ""
        } ${
          active
            ? "text-sidebar-primary-foreground shadow-lg shadow-black/15"
            : "text-sidebar-foreground/72 hover:bg-white/10 hover:text-sidebar-foreground"
        }`}
      >
        {active && (
          <motion.span
            layoutId={`dashboard-active-pill-${variant}`}
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--mentor-lime)] to-[color-mix(in_oklch,var(--mentor-lime)_72%,white)]"
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 460, damping: 34 }
            }
          />
        )}
        <span
          className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-full transition-colors ${
            active
              ? "bg-[var(--mentor-deep)]/12 text-[var(--mentor-deep)]"
              : "bg-white/10 text-sidebar-foreground group-hover:bg-white/16"
          }`}
        >
          <Icon className="size-[17px]" aria-hidden="true" />
        </span>
        <span
          className={`relative z-10 truncate transition-[opacity,width] duration-200 motion-reduce:transition-none ${
            collapsed ? "w-0 overflow-hidden opacity-0" : "w-auto opacity-100"
          }`}
        >
          {label}
        </span>
      </Link>
    );
  };

  return (
    <aside
      className={`dashboard-deep-panel flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 text-sidebar-foreground shadow-2xl shadow-[var(--mentor-deep)]/20 ${
        collapsed ? "px-2.5" : "px-4"
      }`}
    >
      <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/10">
        <Link
          href="/"
          onClick={onNavigate}
          aria-label="MentorLagbe home"
          title={collapsed ? "MentorLagbe home" : undefined}
          className={`group flex min-w-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mentor-lime)] ${
            collapsed ? "mx-auto" : ""
          }`}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[var(--mentor-lime)] text-[var(--mentor-deep)] shadow-lg shadow-black/15 transition-transform duration-200 group-hover:rotate-[-4deg] motion-reduce:transition-none">
            <GraduationCap className="size-5" aria-hidden="true" />
          </span>
          <span
            className={`whitespace-nowrap text-[16px] font-bold tracking-tight transition-[opacity,width] duration-200 motion-reduce:transition-none ${
              collapsed
                ? "w-0 overflow-hidden opacity-0"
                : "w-auto opacity-100"
            }`}
          >
            Mentor<span className="text-[var(--mentor-lime)]">Lagbe</span>
          </span>
        </Link>
        {variant === "mobile" && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-9 shrink-0 rounded-full bg-white/10 text-sidebar-foreground hover:bg-white/16 hover:text-sidebar-foreground"
            aria-label="Close dashboard navigation"
            onClick={onNavigate}
          >
            <X className="size-4" aria-hidden="true" />
          </Button>
        )}
      </div>

      <nav aria-label={`${role} dashboard navigation`} className="flex-1 py-5">
        {!collapsed && (
          <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.18em] text-sidebar-foreground/55 uppercase">
            {heading}
          </p>
        )}
        <div className="space-y-1.5">{items.map(renderNavItem)}</div>
      </nav>

      <div className="shrink-0 border-t border-white/10 py-4">
        {!collapsed && (
          <div className="mb-4 rounded-[1.35rem] border border-white/10 bg-white/8 p-4">
            <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--mentor-lime)] uppercase">
              MentorLagbe workspace
            </p>
            <p className="mt-1.5 text-sm font-bold text-sidebar-foreground">
              {heading}
            </p>
            <p className="mt-1 text-xs leading-5 text-sidebar-foreground/65">
              Your learning and teaching activity, organized in one place.
            </p>
          </div>
        )}
        {!collapsed && (
          <p className="mb-2 px-3 text-[10px] font-bold tracking-[0.18em] text-sidebar-foreground/55 uppercase">
            Account
          </p>
        )}
        <button
          type="button"
          onClick={onLogout}
          disabled={isLoggingOut}
          title={collapsed ? "Log out" : undefined}
          aria-label={collapsed ? "Log out" : undefined}
          className={`group flex h-12 w-full items-center gap-3 rounded-full px-3 text-sm font-semibold text-red-400/90 transition-colors duration-150 hover:bg-red-500/15 hover:text-red-300 disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none ${
            collapsed ? "justify-center px-0" : ""
          }`}
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-red-500/15 text-red-400 transition-colors group-hover:bg-red-500/25 group-hover:text-red-300">
            <LogOut className="size-[17px]" aria-hidden="true" />
          </span>
          <span
            className={`truncate transition-[opacity,width] duration-200 motion-reduce:transition-none ${
              collapsed
                ? "w-0 overflow-hidden opacity-0"
                : "w-auto opacity-100"
            }`}
          >
            {isLoggingOut ? "Signing out..." : "Log out"}
          </span>
        </button>
      </div>
    </aside>
  );
}
