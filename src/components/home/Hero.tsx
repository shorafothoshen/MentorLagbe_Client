"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Search,
  Star,
  UsersRound,
  Video,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/shared/Magnetic";

const HEADLINE_WORDS = [
  "Find",
  "Your",
  "Ideal Tutor",
  "or",
  "Mentorship",
  "Batch",
  "Today",
];

const COMMUNITY_AVATARS = [
  {
    name: "Ayesha Rahman",
    avatarImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
  },
  {
    name: "Mahin Chowdhury",
    avatarImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
  },
  {
    name: "Jannatul Ferdous",
    avatarImage:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=240&q=80",
  },
  {
    name: "Sakib Hasan",
    avatarImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80",
  },
];

export function Hero() {
  const imageFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const imageFrame = imageFrameRef.current;
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (!imageFrame || motionPreference.matches) return;

    let frameId = 0;
    const updateParallax = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const bounds = imageFrame.getBoundingClientRect();
        const distanceFromCenter =
          window.innerHeight / 2 - (bounds.top + bounds.height / 2);
        const offset = Math.max(
          -14,
          Math.min(14, (distanceFromCenter / window.innerHeight) * 18)
        );
        imageFrame.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };

    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    updateParallax();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden">
      <style jsx global>{`
        @keyframes hero-float {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -9px, 0);
          }
        }

        @keyframes hero-float-gentle {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -6px, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-floating-card {
            animation: none !important;
          }
        }
      `}</style>

      <div className="bg-aurora bg-dot-grid">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:py-24">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/75 px-3.5 py-2 text-sm font-semibold text-foreground shadow-sm backdrop-blur">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/50 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
              </span>
              Trusted by 1,000+ students
            </div>

            <h1 className="mt-6 max-w-2xl font-heading text-4xl leading-[1.08] font-extrabold tracking-[-0.045em] text-foreground sm:text-5xl xl:text-6xl">
              {HEADLINE_WORDS.map((word, index) => (
                <span
                  key={word}
                  className="mr-[0.24em] inline-block motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-500 motion-reduce:animate-none"
                  style={{ animationDelay: `${index * 75}ms` }}
                >
                  {word === "Ideal Tutor" ? (
                    <span className="text-gradient">{word}</span>
                  ) : (
                    word
                  )}
                </span>
              ))}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Connect with trusted tutors and focused mentorship batches that
              fit your goals, schedule, and learning style.
            </p>

            <form
              action="/tuitions"
              method="get"
              className="glass mt-8 grid gap-2 rounded-[1.75rem] p-2 shadow-xl shadow-primary/10 ring-1 ring-primary/10 sm:grid-cols-[1fr_150px_auto] sm:items-center sm:rounded-full"
            >
              <label className="flex min-w-0 items-center gap-3 px-3">
                <Search
                  className="size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <span className="sr-only">Subject or topic</span>
                <input
                  type="search"
                  name="search"
                  placeholder="Subject or topic"
                  className="h-11 min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </label>
              <label className="flex h-11 items-center border-t border-border px-3 sm:border-l sm:border-t-0">
                <span className="sr-only">Tuition mode</span>
                <select
                  name="mode"
                  defaultValue=""
                  className="w-full cursor-pointer appearance-none bg-transparent text-sm text-muted-foreground outline-none"
                >
                  <option value="">Any mode</option>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </label>
              <Button
                type="submit"
                className="h-11 rounded-full bg-primary px-6 font-bold text-primary-foreground shadow-md shadow-primary/25 hover:bg-primary/90 hover:shadow-lg"
              >
                Search
              </Button>
            </form>

            <div className="mt-5 flex flex-wrap gap-3">
              <Magnetic>
                <Button
                  render={<Link href="/tuitions" />}
                  nativeButton={false}
                  className="shine h-11 rounded-full bg-gradient-to-r from-primary to-primary/80 px-5 font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none"
                >
                  Browse Tuitions
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </Magnetic>
              <Magnetic>
                <Button
                  render={<Link href="/sign-up?role=tutor" />}
                  nativeButton={false}
                  variant="outline"
                  className="h-11 rounded-full border-border/80 bg-background/70 px-5 font-semibold text-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 motion-reduce:transform-none"
                >
                  Become a Tutor
                </Button>
              </Magnetic>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <div className="flex -space-x-3" aria-label="Learner community">
                {COMMUNITY_AVATARS.map((person) => (
                  <Image
                    key={person.name}
                    src={person.avatarImage}
                    alt={person.name}
                    width={38}
                    height={38}
                    unoptimized
                    className="size-10 rounded-full border-2 border-background object-cover shadow-sm"
                  />
                ))}
              </div>
              <div>
                <div
                  className="flex items-center gap-1 text-sm font-bold text-foreground"
                  aria-label="Rated 4.9 out of 5"
                >
                  <span>4.9</span>
                  <span className="ml-1 flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        className="size-3.5"
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Loved by learners across Bangladesh
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] py-5 sm:py-8 lg:py-10">
            <div className="pointer-events-none absolute -inset-8 rounded-[45%] bg-accent/35 blur-3xl" />
            <div
              ref={imageFrameRef}
              className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] border-4 border-card bg-card shadow-2xl shadow-primary/20 ring-1 ring-primary/15 will-change-transform motion-reduce:transform-none"
            >
              <Image
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85"
                alt="Students learning together with a mentor"
                fill
                priority
                unoptimized
                sizes="(max-width: 1024px) 90vw, 44vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-background sm:p-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/15 px-3 py-1.5 text-xs font-semibold backdrop-blur-md">
                  <BookOpenCheck className="size-3.5" aria-hidden="true" />
                  Learning, made personal
                </span>
                <p className="mt-4 max-w-sm font-heading text-2xl font-bold leading-tight sm:text-3xl">
                  The right guidance changes everything.
                </p>
              </div>
            </div>

            <div className="hero-floating-card glass absolute -left-2 top-10 flex items-center gap-3 rounded-[1.35rem] p-3 shadow-xl shadow-primary/15 [animation:hero-float_6s_ease-in-out_infinite] sm:-left-8 sm:top-16 sm:p-4 motion-reduce:animate-none">
              <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <UsersRound className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-lg font-bold leading-tight text-foreground">
                  500+
                </span>
                <span className="text-xs text-muted-foreground">Expert tutors</span>
              </span>
            </div>

            <div className="hero-floating-card glass absolute -right-2 top-[42%] flex items-center gap-3 rounded-[1.35rem] p-3 shadow-xl shadow-primary/15 [animation:hero-float-gentle_7s_ease-in-out_infinite] sm:-right-8 sm:p-4 motion-reduce:animate-none">
              <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <Video className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-bold leading-tight text-foreground">
                  Live classes
                </span>
                <span className="text-xs text-muted-foreground">Learn from anywhere</span>
              </span>
            </div>

            <div className="hero-floating-card glass absolute -bottom-1 left-4 flex items-center gap-3 rounded-[1.35rem] p-3 shadow-xl shadow-primary/15 [animation:hero-float_8s_ease-in-out_infinite] sm:bottom-3 sm:left-10 sm:p-4 motion-reduce:animate-none">
              <span className="grid size-10 place-items-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Star className="size-5" fill="currentColor" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-lg font-bold leading-tight text-foreground">
                  4.9 / 5
                </span>
                <span className="text-xs text-muted-foreground">Learner rating</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
