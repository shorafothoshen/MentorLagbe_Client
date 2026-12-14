import Link from "next/link";
import {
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

const SUPPORT_LINKS = [
  { label: "About MentorLagbe", href: "/about" },
  { label: "Tuition payments", href: "/payment" },
  { label: "Tutor pricing", href: "/pricing" },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse tuitions", href: "/tuitions" },
  { label: "Pricing", href: "/pricing" },
  { label: "How it works", href: "/about" },
];

const SOCIAL_LINKS = [
  { label: "X", href: "https://x.com", Icon: FaXTwitter },
  { label: "Facebook", href: "https://facebook.com", Icon: FaFacebookF },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedinIn },
  { label: "YouTube", href: "https://youtube.com", Icon: FaYoutube },
];

export function Footer() {
  return (
    <footer className="mentor-deep-panel relative isolate overflow-hidden border-t border-primary/20">
      <div className="relative">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:gap-8 lg:text-left">
            <div className="flex flex-col items-center lg:items-start">
              <Link
                href="/"
                aria-label="MentorLagbe home"
                className="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span className="grid size-11 place-items-center rounded-2xl bg-accent text-accent-foreground shadow-lg shadow-black/10">
                  <GraduationCap className="size-5" aria-hidden="true" />
                </span>
                <span className="text-lg font-bold tracking-tight text-white">
                  Mentor
                  <span className="text-accent">
                    Lagbe
                  </span>
                </span>
              </Link>
              <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-white/72 lg:mx-0">
                Helping learners across Bangladesh connect with mentors who make
                learning feel possible.
              </p>
              
            </div>

            <div>
              <h3 className="text-sm font-bold tracking-wide text-white">Explore</h3>
              <ul className="mt-4 space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/68 transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold tracking-wide text-white">Support</h3>
              <ul className="mt-4 space-y-3">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/68 transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold tracking-wide text-white">Contact</h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <a
                    href="mailto:support@mentorlagbe.com"
                    className="group flex items-start justify-center gap-3 text-sm text-white/68 transition-colors hover:text-accent lg:justify-start"
                  >
                    <Mail
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>support@mentorlagbe.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+8801700000000"
                    className="group flex items-start justify-center gap-3 text-sm text-white/68 transition-colors hover:text-accent lg:justify-start"
                  >
                    <Phone
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>+880 1700-000000</span>
                  </a>
                </li>
                <li className="flex items-start justify-center gap-3 text-sm text-white/68 lg:justify-start">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>Dhanmondi, Dhaka, Bangladesh</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center gap-4 border-t border-white/14 py-5 text-center lg:flex-row lg:justify-between lg:text-left">
            <p className="text-xs text-white/62 sm:text-sm">
              © {new Date().getFullYear()} MentorLagbe. All rights reserved.
            </p>
            <nav aria-label="Social media">
              <ul className="flex items-center justify-center gap-2">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`MentorLagbe on ${label}`}
                      className="grid size-10 place-items-center rounded-full border border-white/16 bg-white/8 text-white/78 transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-accent-foreground motion-reduce:transform-none motion-reduce:transition-none"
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
