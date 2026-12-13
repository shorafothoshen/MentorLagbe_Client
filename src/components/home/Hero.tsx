"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Search,
  Sparkles,
  Star,
  UsersRound,
  Video,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/shared/Magnetic";

const BACKGROUND_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=88",
    objectPosition: "58% 45%",
  },
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2000&q=88",
    objectPosition: "56% 50%",
  },
  {
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=88",
    objectPosition: "58% 50%",
  },
];

const CAROUSEL_INTERVAL_MS = 3500;

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDocumentHidden, setIsDocumentHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const updateMotionPreference = () =>
      setPrefersReducedMotion(motionPreference.matches);
    const updateVisibility = () => setIsDocumentHidden(document.hidden);

    updateMotionPreference();
    updateVisibility();
    motionPreference.addEventListener("change", updateMotionPreference);
    document.addEventListener("visibilitychange", updateVisibility);

    return () => {
      motionPreference.removeEventListener("change", updateMotionPreference);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (isPaused || isDocumentHidden || prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % BACKGROUND_SLIDES.length);
    }, CAROUSEL_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [isPaused, isDocumentHidden, prefersReducedMotion]);

  return (
    <section
      className="relative isolate overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <style jsx global>{`
        @keyframes hero-background-ken-burns {
          0% {
            transform: scale(1.035) translate3d(0, 0, 0);
          }
          100% {
            transform: scale(1.12) translate3d(-1.15%, 0.65%, 0);
          }
        }

        @keyframes hero-carousel-progress {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        @keyframes hero-rise-in {
          from {
            opacity: 0;
            transform: translate3d(0, 18px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes hero-glow-drift {
          0%,
          100% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 0.65;
          }
          50% {
            transform: translate3d(16px, -12px, 0) scale(1.08);
            opacity: 0.95;
          }
        }

        .hero-rise {
          animation: hero-rise-in 760ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-background-image,
          .hero-carousel-progress,
          .hero-rise,
          .hero-glow {
            animation: none !important;
          }
        }
      `}</style>

      {/* Full-bleed background carousel */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="flex h-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
        >
          {BACKGROUND_SLIDES.map((slide, index) => (
            <div
              key={slide.src}
              className="relative h-full w-full shrink-0 overflow-hidden"
            >
              <Image
                src={slide.src}
                alt=""
                fill
                priority={index === 0}
                loading={index === 0 ? undefined : "eager"}
                unoptimized
                sizes="100vw"
                style={{ objectPosition: slide.objectPosition }}
                className={`hero-background-image object-cover saturate-[1.12] contrast-[1.04] ${
                  index === activeSlide && !prefersReducedMotion
                    ? "[animation:hero-background-ken-burns_6s_ease-out_forwards]"
                    : "scale-[1.035]"
                }`}
              />
            </div>
          ))}
        </div>

        {/*
          Soft cinematic depth behind the centered copy only. The photograph
          stays vivid toward the edges, with no panel/card over it.
        */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_72%_68%_at_50%_46%,rgb(2_44_34/0.68)_0%,rgb(2_44_34/0.52)_42%,rgb(2_44_34/0.18)_72%,transparent_100%)] dark:bg-[radial-gradient(ellipse_72%_68%_at_50%_46%,rgb(1_31_24/0.78)_0%,rgb(1_31_24/0.62)_42%,rgb(1_31_24/0.24)_72%,transparent_100%)]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-emerald-950/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-emerald-950/55 via-emerald-950/12 to-transparent" />
        <div className="hero-glow absolute left-[8%] top-[16%] size-72 rounded-full bg-lime-300/20 blur-3xl [animation:hero-glow-drift_9s_ease-in-out_infinite]" />
        <div className="hero-glow absolute bottom-[10%] right-[7%] size-80 rounded-full bg-emerald-400/20 blur-3xl [animation:hero-glow-drift_11s_ease-in-out_infinite_reverse]" />
        <div className="absolute left-[6%] top-[20%] hidden size-36 rounded-full border border-white/15 lg:block" />
        <div className="absolute bottom-[18%] right-[6%] hidden size-44 rounded-full border border-dashed border-lime-200/25 lg:block" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[min(740px,calc(100svh-4.5rem))] w-full max-w-7xl items-center justify-center px-4 py-14 sm:px-6 sm:py-16 lg:min-h-[min(760px,calc(100svh-5rem))] lg:px-8">
        <div className="mx-auto w-full max-w-4xl text-center text-white">
          <div className="hero-rise flex justify-center [animation-delay:60ms]">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-emerald-950/35 px-4 py-2 text-[13px] font-bold shadow-lg shadow-emerald-950/20 backdrop-blur-md">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime-300/60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2.5 rounded-full bg-lime-300" />
              </span>
              Trusted by 1,000+ students
              <span className="hidden h-4 w-px bg-white/25 sm:block" aria-hidden="true" />
              <span className="hidden items-center gap-1 text-lime-200 sm:inline-flex">
                <Star className="size-3.5" fill="currentColor" aria-hidden="true" />
                4.9 rating
              </span>
            </div>
          </div>

          <h1 className="hero-rise mx-auto mt-6 max-w-3xl font-heading text-[2.7rem] leading-[1.03] font-extrabold tracking-[-0.05em] text-balance drop-shadow-[0_4px_24px_rgb(0_0_0/0.35)] [animation-delay:140ms] sm:text-6xl lg:text-[4.25rem]">
            Find Your{" "}
            <span className="relative inline-block bg-gradient-to-r from-lime-300 via-emerald-300 to-lime-200 bg-clip-text text-transparent">
              Ideal Tutor
              <svg
                className="absolute -bottom-1.5 left-0 h-2.5 w-full text-lime-300"
                viewBox="0 0 220 14"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 10C62 3 150 2 216 8"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            or Mentorship Batch Today
          </h1>

          <p className="hero-rise mx-auto mt-5 max-w-2xl text-[15px] leading-7 font-medium text-white/85 drop-shadow-[0_2px_14px_rgb(0_0_0/0.45)] [animation-delay:220ms] sm:text-lg sm:leading-8">
            Connect with trusted tutors and focused mentorship batches that
            fit your goals, schedule, and learning style.
          </p>

          <form
            action="/tuitions"
            method="get"
            className="hero-rise mx-auto mt-7 grid max-w-2xl gap-2 rounded-[1.6rem] bg-white/95 p-2 text-left text-slate-900 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.55)] ring-1 ring-white/60 backdrop-blur-xl [animation-delay:300ms] sm:grid-cols-[1fr_150px_auto] sm:items-center sm:rounded-full"
            aria-label="Search tuitions"
          >
            <label className="flex min-w-0 items-center gap-3 px-3">
              <Search
                className="size-4 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <span className="sr-only">Subject or topic</span>
              <input
                type="search"
                name="search"
                placeholder="Subject or topic"
                className="h-11 min-w-0 flex-1 bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-500"
              />
            </label>
            <label className="flex h-11 items-center border-t border-slate-200 px-3 sm:border-l sm:border-t-0">
              <span className="sr-only">Tuition mode</span>
              <select
                name="mode"
                defaultValue=""
                className="w-full cursor-pointer appearance-none bg-transparent text-sm font-medium text-slate-600 outline-none"
              >
                <option value="">Any mode</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>
            </label>
            <Button
              type="submit"
              className="h-11 rounded-full bg-emerald-600 px-7 font-bold text-white shadow-md shadow-emerald-600/30 transition hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/35"
            >
              Search
            </Button>
          </form>

          <div className="hero-rise mt-5 flex flex-wrap items-center justify-center gap-3 [animation-delay:380ms]">
            <Magnetic>
              <Button
                render={<Link href="/tuitions" />}
                nativeButton={false}
                className="shine h-11 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 px-6 font-bold text-white shadow-lg shadow-emerald-950/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-600/35 motion-reduce:transform-none"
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
                className="h-11 rounded-full border-white/35 bg-white/10 px-6 font-bold text-white shadow-lg shadow-emerald-950/20 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white/55 hover:bg-white/20 hover:text-white motion-reduce:transform-none"
              >
                <Sparkles className="size-4 text-lime-300" aria-hidden="true" />
                Become a Tutor
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/25 bg-emerald-950/35 px-3 py-2.5 shadow-lg shadow-emerald-950/20 backdrop-blur-md sm:bottom-7"
        aria-hidden="true"
      >
        {BACKGROUND_SLIDES.map((slide, index) => (
          <span
            key={`${slide.src}-indicator`}
            className={`relative h-1.5 overflow-hidden rounded-full bg-white/45 transition-all duration-500 ${
              index === activeSlide ? "w-11" : "w-4"
            }`}
          >
            {index === activeSlide ? (
              <span
                key={activeSlide}
                className="hero-carousel-progress absolute inset-0 origin-left rounded-full bg-lime-300 [animation:hero-carousel-progress_4.5s_linear_forwards]"
                style={{
                  animationPlayState:
                    isPaused || isDocumentHidden || prefersReducedMotion
                      ? "paused"
                      : "running",
                }}
              />
            ) : null}
          </span>
        ))}
      </div>
    </section>
  );
}
