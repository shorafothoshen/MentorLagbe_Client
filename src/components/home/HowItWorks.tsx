"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  ClipboardCheck,
  GraduationCap,
  Search,
  Sparkles,
  UserRoundPlus,
} from "lucide-react";

type Step = {
  number: string;
  title: string;
  description: string;
  Icon: LucideIcon;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Create account",
    description:
      "Set up your student or tutor profile and tell us a little about your goals.",
    Icon: UserRoundPlus,
  },
  {
    number: "02",
    title: "Search or post a tuition",
    description:
      "Find a tutor by subject and location, or post the tuition opportunity you need.",
    Icon: Search,
  },
  {
    number: "03",
    title: "Apply or manage applicants",
    description:
      "Students apply to the right opportunities while tutors review interested learners.",
    Icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Learn and grow",
    description:
      "Connect, start learning, and make steady progress toward your goals.",
    Icon: GraduationCap,
  },
];

const PARTICLES = [
  { left: "6%", top: "12%", size: 5, delay: "0s" },
  { left: "46%", top: "6%", size: 4, delay: "0.7s" },
  { left: "92%", top: "16%", size: 6, delay: "1.3s" },
  { left: "38%", top: "88%", size: 5, delay: "0.4s" },
  { left: "86%", top: "82%", size: 4, delay: "1.8s" },
  { left: "12%", top: "64%", size: 4, delay: "2.2s" },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((current) => (current + 1) % steps.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion]);

  const progress = active / (steps.length - 1);

  return (
    <section
      className="page-wrap section-space relative"
      aria-label="How it works"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <style>{`
        @keyframes hiw-blob {
          0%, 100% { border-radius: 58% 42% 55% 45% / 48% 56% 44% 52%; }
          33% { border-radius: 45% 55% 48% 52% / 58% 44% 56% 42%; }
          66% { border-radius: 52% 48% 60% 40% / 44% 52% 48% 56%; }
        }
        @keyframes hiw-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes hiw-twinkle {
          0%, 100% { opacity: .25; transform: scale(.7); }
          50% { opacity: 1; transform: scale(1.25); }
        }
        @keyframes hiw-ring {
          0% { box-shadow: 0 0 0 0 rgba(163,230,53,.45), 0 0 28px rgba(163,230,53,.55); }
          70% { box-shadow: 0 0 0 16px rgba(163,230,53,0), 0 0 28px rgba(163,230,53,.55); }
          100% { box-shadow: 0 0 0 0 rgba(163,230,53,0), 0 0 28px rgba(163,230,53,.55); }
        }
        .hiw-blob { animation: hiw-blob 12s ease-in-out infinite; }
        .hiw-float { animation: hiw-float 5s ease-in-out infinite; }
        .hiw-particle { animation: hiw-twinkle 3.2s ease-in-out infinite; }
        .hiw-active-icon { animation: hiw-ring 2.8s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hiw-blob, .hiw-float, .hiw-particle, .hiw-active-icon { animation: none; }
        }
      `}</style>

      {/* soft edgeless glow + particles, no card/border stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-1/3 -z-0 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-10 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
      />
      {PARTICLES.map((particle, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="hiw-particle pointer-events-none absolute rounded-full bg-lime-300 shadow-[0_0_12px_rgba(163,230,53,0.9)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
          }}
        />
      ))}

      <div className="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Left: heading, CTA, blob image */}
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
            <Sparkles className="size-3.5" aria-hidden="true" />
            A simple start
          </span>
          <h2 className="mt-5 max-w-xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            Four steps to your next big step.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Whether you are looking for a tutor or ready to teach, MentorLagbe
            makes it easy to get started.
          </p>
          <Link
            href="/sign-up"
            className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-lime-300 to-emerald-400 px-7 text-sm font-bold shadow-lg shadow-lime-500/25 transition duration-300 hover:scale-[1.03] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transform-none"
            style={{ color: "#052e16" }}
          >
            Get started
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>

          <div className="relative mt-12 max-w-lg">
            <div
              aria-hidden="true"
              className="hiw-blob absolute -inset-3 bg-gradient-to-br from-lime-400/35 via-emerald-500/25 to-transparent blur-md"
            />
            <div className="hiw-blob relative overflow-hidden shadow-2xl shadow-emerald-950/30">
              <Image
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85"
                alt="Students learning together with a tutor"
                width={1200}
                height={800}
                unoptimized
                sizes="(max-width: 1024px) 100vw, 512px"
                className="aspect-[4/3] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-emerald-950/35 via-transparent to-transparent"
              />
            </div>
            <span
              className="hiw-float absolute -bottom-4 left-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-lime-300 to-emerald-400 px-4 py-2 text-xs font-bold shadow-lg shadow-lime-500/30"
              style={{ color: "#052e16" }}
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-700 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-800" />
              </span>
              120+ tutors ready to teach
            </span>
          </div>
        </div>

        {/* Right: vertical timeline */}
        <ol className="relative min-w-0">
          {/* track + progress fill + travelling dot */}
          <span
            aria-hidden="true"
            className="absolute bottom-10 left-8 top-10 w-0.5 -translate-x-1/2 rounded-full bg-primary/15"
          />
          <span
            aria-hidden="true"
            className="absolute left-8 top-10 w-0.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-lime-300 to-emerald-500 shadow-[0_0_14px_rgba(163,230,53,0.8)] transition-[height] duration-1000 ease-in-out motion-reduce:transition-none"
            style={{ height: `calc((100% - 5rem) * ${progress})` }}
          />
          <span
            aria-hidden="true"
            className="absolute left-8 z-10 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-300 shadow-[0_0_18px_rgba(163,230,53,1)] transition-[top] duration-1000 ease-in-out motion-reduce:transition-none"
            style={{ top: `calc(2.5rem + (100% - 5rem) * ${progress})` }}
          />

          {steps.map((step, index) => {
            const { Icon } = step;
            const isActive = index === active;
            const isDone = index < active;
            return (
              <li key={step.number} className="relative">
                <button
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  aria-current={isActive ? "step" : undefined}
                  className="group flex w-full items-start gap-5 rounded-3xl px-2 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-7 sm:px-4"
                >
                  <span
                    className={`relative z-10 grid size-16 shrink-0 place-items-center rounded-full transition-all duration-500 motion-reduce:transition-none ${
                      isActive
                        ? "hiw-active-icon scale-110 bg-gradient-to-br from-lime-300 to-emerald-400"
                        : isDone
                          ? "bg-primary/20 text-primary"
                          : "border-2 border-primary/30 bg-background text-primary group-hover:border-primary/60"
                    }`}
                    style={isActive ? { color: "#052e16" } : undefined}
                  >
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span
                    className={`min-w-0 pt-1 transition-all duration-500 motion-reduce:transition-none ${
                      isActive ? "translate-x-1 opacity-100" : "opacity-70"
                    }`}
                  >
                    <span
                      className={`text-xs font-extrabold tracking-[0.2em] ${
                        isActive ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      STEP {step.number}
                    </span>
                    <span
                      className={`mt-1 block font-heading text-xl font-bold tracking-tight transition-colors duration-500 sm:text-2xl ${
                        isActive ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {step.title}
                    </span>
                    <span className="mt-1.5 block max-w-md text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                      {step.description}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
