"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import {
  ArrowUpRight,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Sun,
  UserCog,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { UserAvatar } from "@/components/auth/UserAvatar";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/badge";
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
import { ScrollProgress } from "@/components/shared/ScrollProgress";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse tuitions", href: "/tuitions" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

const ROLE_STYLES: Record<string, string> = {
  student: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  tutor: "bg-lime-500/15 text-lime-700 dark:text-lime-300",
  admin: "bg-amber-500/10 text-amber-600 dark:text-amber-300",
};

type NavUser = {
  name: string;
  email: string;
  image?: string | null;
  userRole?: string;
  role?: string;
};

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-10 rounded-full text-muted-foreground hover:text-foreground"
      aria-label="Toggle color theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <Sun className="size-4.5 dark:hidden" aria-hidden="true" />
      <Moon className="hidden size-4.5 dark:block" aria-hidden="true" />
    </Button>
  );
}

function RoleBadge({ role }: { role: string }) {
  return (
    <Badge
      variant="secondary"
      className={cn("rounded-full border-0 px-2.5 capitalize", ROLE_STYLES[role])}
    >
      {role}
    </Badge>
  );
}

type NavbarProps = {
  showProgress?: boolean;
};

export function Navbar({ showProgress = true }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [sheetOpen, setSheetOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const user = session?.user as NavUser | undefined;
  const role =
    user?.userRole ??
    (user?.role === "admin" || user?.role === "tutor" ? user.role : "student");

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 8);

    window.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();

    return () => {
      window.removeEventListener("scroll", updateScrollState);
    };
  }, []);

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          setSheetOpen(false);
          toast.success("Signed out successfully");
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  return (
    <>
      {showProgress && <ScrollProgress />}
      <header className="fixed inset-x-0 top-0 z-50">
        <nav className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
          <div
            className={cn(
              "flex h-16 items-center justify-between gap-3 rounded-full border px-3 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 sm:px-5 motion-reduce:transition-none",
              scrolled
                ? "border-primary/15 bg-card/92 shadow-xl shadow-primary/10"
                : "border-primary/10 bg-card/82 shadow-md shadow-primary/5"
            )}
          >
            <Link
              href="/"
              aria-label="MentorLagbe home"
              className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className="grid size-10 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-md shadow-primary/25 transition-transform duration-200 group-hover:rotate-[-4deg] group-hover:scale-105 motion-reduce:transition-none">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <span className="text-[17px] font-bold tracking-tight text-foreground sm:text-lg">
                Mentor<span className="bg-gradient-to-r from-primary to-primary/65 bg-clip-text text-transparent">Lagbe</span>
              </span>
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);

                return (
                  <li key={link.href}>
                    <Button
                      render={<Link href={link.href} />}
                      nativeButton={false}
                      variant="ghost"
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative h-10 rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                        active && "bg-accent/70 font-bold text-accent-foreground hover:bg-accent hover:text-accent-foreground",
                        "after:absolute after:inset-x-4 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 hover:after:scale-x-100 motion-reduce:after:transition-none",
                        active && "after:scale-x-100"
                      )}
                    >
                      {link.label}
                    </Button>
                  </li>
                );
              })}
            </ul>

            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <ThemeToggle />

              {isPending ? (
                <Skeleton className="hidden size-10 rounded-full sm:block" />
              ) : user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Open account menu"
                        className="hidden size-10 rounded-full transition-transform hover:scale-105 sm:inline-flex motion-reduce:transition-none"
                      />
                    }
                  >
                    <UserAvatar user={user} />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    sideOffset={8}
                    className="mentor-public min-w-60 rounded-[1.35rem] border border-border bg-popover p-1.5 shadow-2xl"
                  >
                    <DropdownMenuGroup>
                      <DropdownMenuLabel className="px-3 py-2.5">
                        <span className="block truncate text-sm font-bold text-foreground">
                          {user.name}
                        </span>
                        <span className="mt-0.5 block truncate text-xs font-normal text-muted-foreground">
                          {user.email}
                        </span>
                        <RoleBadge role={role} />
                      </DropdownMenuLabel>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="h-10 cursor-pointer rounded-xl px-3"
                      onClick={() => router.push("/dashboard/profile")}
                    >
                      <UserCog
                        className="size-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="h-10 cursor-pointer rounded-xl px-3"
                      onClick={() => router.push(`/dashboard/${role}`)}
                    >
                      <LayoutDashboard
                        className="size-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      variant="destructive"
                      className="h-10 cursor-pointer rounded-xl px-3"
                      onClick={handleLogout}
                    >
                      <LogOut className="size-4" aria-hidden="true" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="hidden items-center gap-1.5 sm:flex">
                  <Button
                    render={<Link href="/sign-in" />}
                    nativeButton={false}
                    variant="ghost"
                    className="h-10 rounded-full px-4 font-semibold"
                  >
                    Sign in
                  </Button>
                  <Button
                    render={<Link href="/sign-up" />}
                    nativeButton={false}
                    className="group h-10 rounded-full bg-primary px-5 font-bold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg motion-reduce:transform-none"
                  >
                    Get started
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                  </Button>
                </div>
              )}

              <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger
                  render={
                    <Button
                      variant="outline"
                      size="icon"
                      className="size-10 rounded-full border-border/70 lg:hidden"
                      aria-label="Open navigation menu"
                    />
                  }
                >
                  <Menu className="size-4.5" aria-hidden="true" />
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="mentor-public flex w-[min(88vw,360px)] flex-col gap-0 border-l border-border/70 bg-background/95 p-0 backdrop-blur-2xl"
                >
                  <SheetHeader className="border-b border-border/70 p-5 text-left">
                    <SheetTitle className="flex items-center gap-2.5">
                      <span className="grid size-9 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-md shadow-primary/25">
                        <GraduationCap className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-bold tracking-tight">
                        Mentor<span className="text-primary">Lagbe</span>
                      </span>
                    </SheetTitle>
                    <SheetDescription className="sr-only">
                      Navigate MentorLagbe
                    </SheetDescription>
                  </SheetHeader>

                  <ul className="flex-1 space-y-1 p-4">
                    {NAV_LINKS.map((link) => {
                      const active = isActive(link.href);

                      return (
                        <li key={link.href}>
                          <Button
                            render={<Link href={link.href} />}
                            nativeButton={false}
                            variant="ghost"
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "h-12 w-full justify-start rounded-xl px-4 text-base text-muted-foreground",
                              active && "bg-accent/70 font-bold text-accent-foreground hover:bg-accent hover:text-accent-foreground"
                            )}
                            onClick={() => setSheetOpen(false)}
                          >
                            {link.label}
                          </Button>
                        </li>
                      );
                    })}
                  </ul>

                  {user && (
                    <div className="border-t border-border/70 p-4 sm:hidden">
                      <button
                        type="button"
                        onClick={() => {
                          setSheetOpen(false);
                          router.push("/dashboard/profile");
                        }}
                        aria-label="View profile"
                        className="flex w-full items-center gap-3 rounded-2xl border border-border/70 bg-muted/40 p-3 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <UserAvatar user={user} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-foreground">
                            {user.name}
                          </span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {user.email}
                          </span>
                        </span>
                        <RoleBadge role={role} />
                      </button>
                    </div>
                  )}

                  {!isPending && !user && (
                    <div className="grid grid-cols-2 gap-3 border-t border-border/70 p-4">
                      <Button
                        render={<Link href="/sign-in" />}
                        nativeButton={false}
                        variant="outline"
                        className="h-11 rounded-full"
                        onClick={() => setSheetOpen(false)}
                      >
                        Sign in
                      </Button>
                      <Button
                        render={<Link href="/sign-up" />}
                        nativeButton={false}
                        className="h-11 rounded-full bg-primary font-bold text-primary-foreground shadow-md shadow-primary/25"
                        onClick={() => setSheetOpen(false)}
                      >
                        Get started
                      </Button>
                    </div>
                  )}
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>
      </header>
      <div aria-hidden="true" className="h-[88px]" />
    </>
  );
}

export default Navbar;