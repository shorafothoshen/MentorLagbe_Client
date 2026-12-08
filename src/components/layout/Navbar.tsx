"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ArrowUpRight, GraduationCap, Menu, Moon, Sun } from "lucide-react";

import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-10 rounded-full text-muted-foreground hover:text-foreground"
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <Sun className="size-4.5 dark:hidden" aria-hidden="true" />
      <Moon className="hidden size-4.5 dark:block" aria-hidden="true" />
    </Button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const updateScrollState = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

      setScrolled(window.scrollY > 8);
      setScrollProgress(Math.min(Math.max(nextProgress, 0), 1));
    };

    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    updateScrollState();

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <>
      <div
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress * 100)}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary transition-transform duration-150 motion-reduce:transition-none"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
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
