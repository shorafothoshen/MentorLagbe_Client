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
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
  student: "bg-sky-500/10 text-sky-600 dark:text-sky-300",
  tutor: "bg-violet-500/10 text-violet-600 dark:text-violet-300",
  admin: "bg-amber-500/10 text-amber-600 dark:text-amber-300",
};

type NavUser = {
  name: string;
  email: string;
  image?: string | null;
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

function UserAvatar({ user, className }: { user: NavUser; className?: string }) {
  return (
    <Avatar className={cn("size-10 ring-2 ring-primary/20", className)}>
      <AvatarImage src={user.image ?? undefined} alt={user.name} className="object-cover" />
      <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 font-semibold text-primary-foreground">
        {user.name?.charAt(0).toUpperCase() || "U"}
      </AvatarFallback>
    </Avatar>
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
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const user = session?.user as NavUser | undefined;
  const role = user?.role ?? "student";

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
          setProfileOpen(false);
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
              "flex h-16 items-center justify-between gap-3 rounded-2xl border px-3 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 sm:px-5 motion-reduce:transition-none",
              scrolled
                ? "border-border/80 bg-background/90 shadow-lg shadow-foreground/5"
                : "border-border/60 bg-background/75 shadow-sm shadow-foreground/5"
            )}
          >
            <Link
              href="/"
              aria-label="MentorLagbe home"
              className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-sm transition-transform duration-200 group-hover:rotate-[-4deg] group-hover:scale-105 motion-reduce:transition-none">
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
                        active && "bg-primary/10 text-primary hover:bg-primary/10 hover:text-primary",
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
                <button
                  type="button"
                  onClick={() => setProfileOpen(true)}
                  aria-label="Open account menu"
                  aria-haspopup="dialog"
                  className="hidden rounded-full transition-transform sm:block hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none"
                >
                  <UserAvatar user={user} />
                </button>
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
                    className="group h-10 rounded-full bg-gradient-to-r from-primary to-primary/80 px-5 font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none"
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
                  className="flex w-[min(88vw,360px)] flex-col gap-0 border-l border-border/70 bg-background/95 p-0 backdrop-blur-2xl"
                >
                  <SheetHeader className="border-b border-border/70 p-5 text-left">
                    <SheetTitle className="flex items-center gap-2.5">
                      <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground">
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
                              active && "bg-primary/10 font-semibold text-primary hover:bg-primary/10 hover:text-primary"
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
                          setProfileOpen(true);
                        }}
                        aria-haspopup="dialog"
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
                        className="h-11 rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground"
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

      {/* Account modal: opens when the user clicks the avatar */}
      {user && (
        <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
          <DialogContent className="max-w-sm gap-0 overflow-hidden rounded-3xl p-0">
            <DialogHeader className="items-center gap-3 border-b border-border/70 bg-gradient-to-b from-primary/10 to-transparent p-6 text-center">
              <UserAvatar user={user} className="size-20 text-2xl ring-4" />
              <div className="space-y-1">
                <DialogTitle className="text-lg font-bold">{user.name}</DialogTitle>
                <DialogDescription className="break-all">{user.email}</DialogDescription>
              </div>
              <RoleBadge role={role} />
            </DialogHeader>

            <div className="space-y-1 p-3">
              <Button
                render={<Link href="/dashboard/profile" />}
                nativeButton={false}
                variant="ghost"
                className="h-12 w-full justify-start gap-3 rounded-xl px-4 text-base"
                onClick={() => setProfileOpen(false)}
              >
                <UserCog className="size-4.5 text-muted-foreground" aria-hidden="true" />
                Profile
              </Button>
              <Button
                render={<Link href={`/dashboard/${role}`} />}
                nativeButton={false}
                variant="ghost"
                className="h-12 w-full justify-start gap-3 rounded-xl px-4 text-base"
                onClick={() => setProfileOpen(false)}
              >
                <LayoutDashboard className="size-4.5 text-muted-foreground" aria-hidden="true" />
                Dashboard
              </Button>
              <Button
                variant="ghost"
                className="h-12 w-full justify-start gap-3 rounded-xl px-4 text-base text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={handleLogout}
              >
                <LogOut className="size-4.5" aria-hidden="true" />
                Logout
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

export default Navbar;