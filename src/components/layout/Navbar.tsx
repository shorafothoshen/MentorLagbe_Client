"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { GraduationCap, Menu, Moon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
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
  { label: "Browse Tuitions", href: "/tuitions" },
  { label: "Pricing", href: "/pricing" },
  { label: "How It Works", href: "/about" },
];

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon"
      className="rounded-full"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Moon className="h-4 w-4" />
    </Button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md transition-shadow",
          scrolled ? "shadow-sm" : "border-transparent"
        )}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="text-xl font-bold tracking-tight">
              Mentor<span className="text-primary">Lagbe</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Button
                  render={<Link href={link.href} />}
                  nativeButton={false}
                  variant="ghost"
                  className={cn(
                    "rounded-full text-muted-foreground",
                    isActive(link.href) &&
                      "bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
                  )}
                >
                  {link.label}
                </Button>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            {/* Desktop account links */}
            <div className="hidden items-center gap-2 sm:flex">
              <Button
                render={<Link href="/sign-in" />}
                nativeButton={false}
                variant="ghost"
                className="rounded-full"
              >
                Sign In
              </Button>
              <Button
                render={<Link href="/sign-up" />}
                nativeButton={false}
                className="rounded-full px-5"
              >
                Sign Up
              </Button>
            </div>

            {/* Mobile + tablet menu */}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full lg:hidden"
                    aria-label="Open menu"
                  />
                }
              >
                <Menu className="h-5 w-5" />
              </SheetTrigger>
              <SheetContent side="right" className="flex w-[300px] flex-col gap-0 p-0 sm:w-[340px]">
                <SheetHeader className="border-b p-4 text-left">
                  <SheetTitle className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    Mentor<span className="-ml-1.5 text-primary">Lagbe</span>
                  </SheetTitle>
                  <SheetDescription className="sr-only">Site navigation</SheetDescription>
                </SheetHeader>

                <ul className="flex-1 space-y-1 overflow-y-auto p-3">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <Button
                        render={<Link href={link.href} />}
                        nativeButton={false}
                        variant="ghost"
                        className={cn(
                          "h-11 w-full justify-start rounded-xl px-4 text-base text-muted-foreground",
                          isActive(link.href) &&
                            "bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
                        )}
                        onClick={() => setSheetOpen(false)}
                      >
                        {link.label}
                      </Button>
                    </li>
                  ))}
                </ul>

                <div className="space-y-1 border-t p-3">
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      render={<Link href="/sign-in" />}
                      nativeButton={false}
                      variant="outline"
                      className="rounded-full"
                      onClick={() => setSheetOpen(false)}
                    >
                      Sign In
                    </Button>
                    <Button
                      render={<Link href="/sign-up" />}
                      nativeButton={false}
                      className="rounded-full"
                      onClick={() => setSheetOpen(false)}
                    >
                      Sign Up
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>
      <div aria-hidden="true" className="h-16" />
    </>
  );
}

export default Navbar;