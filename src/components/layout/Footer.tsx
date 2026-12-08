import Link from "next/link";
import {
  ArrowUpRight,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

import { Button } from "@/components/ui/Button";
import { NAV_LINKS } from "@/lib/mock-data";

const SUPPORT_LINKS = [
  { label: "About MentorLagbe", href: "/about" },
  { label: "Tuition payments", href: "/payment" },
  { label: "Tutor pricing", href: "/pricing" },
];

const SOCIAL_LINKS = [
  { label: "X", href: "https://x.com", Icon: FaXTwitter },
  { label: "Facebook", href: "https://facebook.com", Icon: FaFacebookF },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedinIn },
  { label: "YouTube", href: "https://youtube.com", Icon: FaYoutube },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-border bg-background bg-dot-grid">
      <div className="bg-aurora">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:gap-8">
            <div>
              <Link
                href="/"
                aria-label="MentorLagbe home"
                className="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-sm">
                  <GraduationCap className="size-5" aria-hidden="true" />
                </span>
                <span className="text-lg font-bold tracking-tight text-foreground">
                  Mentor
                  <span className="bg-gradient-to-r from-primary to-primary/65 bg-clip-text text-transparent">
                    Lagbe
                  </span>
                </span>
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
                Helping learners across Bangladesh connect with mentors who make
                learning feel possible.
              </p>

              <div className="mt-6 max-w-sm">
                <label
                  htmlFor="footer-newsletter-email"
                  className="text-sm font-semibold text-foreground"
                >
                  Get learning tips in your inbox
                </label>
                <div className="mt-3 flex gap-2">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    placeholder="Your email address"
                    autoComplete="email"
                    className="h-10 min-w-0 flex-1 rounded-full border border-input bg-background/70 px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                  />
                  {/* TODO: replace with API. */}
                  <Button
                    type="button"
                    aria-label="Subscribe to newsletter"
                    className="size-10 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">Explore</h3>
              <ul className="mt-4 space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">Support</h3>
              <ul className="mt-4 space-y-3">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">Contact</h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <a
                    href="mailto:support@mentorlagbe.com"
                    className="group flex items-start gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Mail
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>support@mentorlagbe.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+8801700000000"
                    className="group flex items-start gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Phone
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>+880 1700-000000</span>
                  </a>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>Dhanmondi, Dhaka, Bangladesh</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-border py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground sm:text-sm">
              © {new Date().getFullYear()} MentorLagbe. All rights reserved.
            </p>
            <nav aria-label="Social media">
              <ul className="flex items-center gap-2">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`MentorLagbe on ${label}`}
                      className="grid size-9 place-items-center rounded-full border border-border bg-card/70 text-muted-foreground transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/10 hover:text-primary motion-reduce:transform-none motion-reduce:transition-none"
                    >
                      <Icon className="size-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
