"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Atom,
  Calculator,
  ChartPie,
  Code2,
  Dna,
  FlaskConical,
  Headphones,
  Languages,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { SUBJECTS } from "@/types/tuition";
import type { TuitionSubject } from "@/types/tuition";

type SubjectOrbitConfig = {
  Icon: LucideIcon;
  /**
   * Starting angle on the orbit ellipse, in degrees. Chosen so the
   * initial (SSR / reduced-motion) layout matches the reference image:
   * Math upper-left, Physics top, Programming upper-right, Accounting
   * right, IELTS lower-right, Biology bottom, Chemistry lower-left,
   * English left. All pills share one angular speed, so this spacing
   * is preserved while they travel around the centre.
   */
  angle: number;
  /** Pill gradient treatment. Text is always dark deep-green. */
  pill: string;
  /** Staggered float delay. */
  delay: string;
};

const SUBJECT_ORBIT_CONFIG: Record<TuitionSubject, SubjectOrbitConfig> = {
  Math: {
    Icon: Calculator,
    angle: 220,
    pill: "from-lime-200 via-lime-300 to-emerald-300 shadow-lime-400/40",
    delay: "0s",
  },
  Physics: {
    Icon: Atom,
    angle: 258,
    pill: "from-lime-200 via-lime-300 to-green-300 shadow-lime-300/40",
    delay: "0.7s",
  },
  Chemistry: {
    Icon: FlaskConical,
    angle: 132,
    pill: "from-teal-200 via-emerald-300 to-lime-300 shadow-emerald-400/40",
    delay: "1.4s",
  },
  Biology: {
    Icon: Dna,
    angle: 80,
    pill: "from-lime-200 via-lime-300 to-green-400 shadow-lime-400/40",
    delay: "2.1s",
  },
  English: {
    Icon: Languages,
    angle: 180,
    pill: "from-lime-100 via-lime-200 to-emerald-200 shadow-emerald-300/30",
    delay: "1.1s",
  },
  Programming: {
    Icon: Code2,
    angle: 304,
    pill: "from-lime-300 via-green-300 to-emerald-400 shadow-green-400/40",
    delay: "0.4s",
  },
  IELTS: {
    Icon: Headphones,
    angle: 36,
    pill: "from-teal-100 via-lime-200 to-emerald-200 shadow-teal-300/30",
    delay: "1.8s",
  },
  Accounting: {
    Icon: ChartPie,
    angle: 350,
    pill: "from-lime-200 via-lime-300 to-emerald-300 shadow-lime-400/40",
    delay: "2.5s",
  },
};

/** Seconds for one full lap of the orbit — slow, clearly moving, readable. */
const ORBIT_LAP_MS = 42_000;
/** Horizontal safety margin: widest pill half-width (~118px) + breathing room. */
const ORBIT_MARGIN_X = 132;
/** Vertical safety margin: pill half-height (~28px) + float + breathing room. */
const ORBIT_MARGIN_Y = 58;

/**
 * SSR / no-JS / reduced-motion position for a pill, as stage percentages.
 * Uses the same ellipse the animation travels, so there is no jump when
 * the animation takes over.
 */
function initialPosition(angleDeg: number): CSSProperties {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    left: `${50 + 40 * Math.cos(rad)}%`,
    top: `${50 + 38 * Math.sin(rad)}%`,
  };
}

/** Tiny decorative stars scattered over the orbit area. */
const PARTICLES = [
  { left: "6%", top: "14%", size: 5, delay: "0s" },
  { left: "13%", top: "82%", size: 4, delay: "1.2s" },
  { left: "24%", top: "8%", size: 3, delay: "0.6s" },
  { left: "34%", top: "90%", size: 5, delay: "1.8s" },
  { left: "52%", top: "6%", size: 4, delay: "0.3s" },
  { left: "63%", top: "94%", size: 3, delay: "1.5s" },
  { left: "70%", top: "30%", size: 3, delay: "2.1s" },
  { left: "84%", top: "10%", size: 5, delay: "0.9s" },
  { left: "94%", top: "66%", size: 4, delay: "1.7s" },
  { left: "95%", top: "24%", size: 3, delay: "2.4s" },
  { left: "4%", top: "44%", size: 3, delay: "1s" },
  { left: "46%", top: "84%", size: 3, delay: "2.7s" },
];

export function TopSubjects() {
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const pausedRef = useRef(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let raf = 0;
    let running = false;
    let lastTime = 0;
    let travelled = 0; // radians travelled since mount
    let width = stage.clientWidth;
    let height = stage.clientHeight;

    const place = () => {
      const cx = width / 2;
      const cy = height / 2;
      const rx = Math.max(180, width / 2 - ORBIT_MARGIN_X);
      const ry = Math.max(140, height / 2 - ORBIT_MARGIN_Y);

      SUBJECTS.forEach((subject, index) => {
        const el = itemRefs.current[index];
        if (!el) return;
        const rad =
          (SUBJECT_ORBIT_CONFIG[subject].angle * Math.PI) / 180 + travelled;
        const x = cx + rx * Math.cos(rad);
        const y = cy + ry * Math.sin(rad);
        el.style.left = "0px";
        el.style.top = "0px";
        // Text stays upright: only translation, never rotation.
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      });
    };

    const tick = (time: number) => {
      if (!running) return;
      const dt = Math.min(50, time - lastTime || 16);
      lastTime = time;
      if (!pausedRef.current && !document.hidden) {
        travelled += (dt / ORBIT_LAP_MS) * Math.PI * 2;
        place();
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || !desktop.matches || reducedMotion.matches) return;
      running = true;
      lastTime = performance.now();
      place();
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const sync = () => {
      if (desktop.matches && !reducedMotion.matches) {
        width = stage.clientWidth;
        height = stage.clientHeight;
        start();
        place();
      } else {
        stop();
        // Restore the static reference positions.
        SUBJECTS.forEach((subject, index) => {
          const el = itemRefs.current[index];
          if (!el) return;
          const pos = initialPosition(SUBJECT_ORBIT_CONFIG[subject].angle);
          el.style.left = String(pos.left);
          el.style.top = String(pos.top);
          el.style.transform = "";
        });
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      if (running) place();
    });
    resizeObserver.observe(stage);

    desktop.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    sync();

    return () => {
      stop();
      resizeObserver.disconnect();
      desktop.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section
      className="page-wrap section-space relative pt-10 sm:pt-14"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onFocus={() => {
        pausedRef.current = true;
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          pausedRef.current = false;
        }
      }}
    >
      <style>{`
        .subject-orbit {
          --orbit-ring: rgba(22, 101, 52, 0.35);
          --orbit-ring-soft: rgba(22, 101, 52, 0.18);
          --orbit-dot: #65a30d;
        }
        .dark .subject-orbit {
          --orbit-ring: rgba(190, 242, 100, 0.55);
          --orbit-ring-soft: rgba(190, 242, 100, 0.22);
          --orbit-dot: #bef264;
        }
        @media (min-width: 1024px) {
          .subject-orbit-item {
            position: absolute;
            z-index: 20;
            transform: translate(-50%, -50%);
            will-change: transform;
          }
        }
        @keyframes subject-orbit-dash {
          to { stroke-dashoffset: -240; }
        }
        @keyframes subject-orbit-dash-reverse {
          to { stroke-dashoffset: 240; }
        }
        @keyframes subject-orbit-float {
          0%, 100% { transform: translateY(-4px); }
          50% { transform: translateY(4px); }
        }
        @keyframes subject-orbit-twinkle {
          0%, 100% { opacity: 0.25; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.25); }
        }
        @keyframes subject-orbit-glow {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 1; }
        }
        .subject-orbit-ring {
          animation: subject-orbit-dash 13s linear infinite;
        }
        .subject-orbit-ring-reverse {
          animation: subject-orbit-dash-reverse 17s linear infinite;
        }
        .subject-orbit-float {
          animation: subject-orbit-float 4.2s ease-in-out infinite;
        }
        .subject-orbit-particle {
          animation: subject-orbit-twinkle 3.6s ease-in-out infinite;
        }
        .subject-orbit-traveller {
          animation: subject-orbit-glow 2.4s ease-in-out infinite;
          filter: drop-shadow(0 0 6px var(--orbit-dot));
        }
        @media (prefers-reduced-motion: reduce) {
          .subject-orbit-ring,
          .subject-orbit-ring-reverse,
          .subject-orbit-float,
          .subject-orbit-particle,
          .subject-orbit-traveller {
            animation: none;
          }
          .subject-orbit-traveller {
            display: none;
          }
        }
      `}</style>

      {/*
       * No card, no border, no stage background: the orbit lives directly
       * in the homepage. Only a soft radial glow with no visible edge.
       */}
      <div ref={stageRef} className="subject-orbit relative lg:min-h-[660px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[85%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(163,230,53,0.16),transparent_68%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(132,204,22,0.13),transparent_68%)]"
        />

        {/* Animated dotted orbit rings */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[130%] w-[125%] max-w-none -translate-x-1/2 -translate-y-1/2 lg:h-full lg:w-full"
          viewBox="0 0 1200 660"
          preserveAspectRatio="none"
          fill="none"
        >
          <ellipse
            className="subject-orbit-ring"
            cx="600"
            cy="330"
            rx="525"
            ry="252"
            stroke="var(--orbit-ring)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="1 13"
          />
          <ellipse
            className="subject-orbit-ring-reverse"
            cx="600"
            cy="330"
            rx="455"
            ry="208"
            stroke="var(--orbit-ring-soft)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="1 12"
          />
          <ellipse
            className="subject-orbit-ring"
            cx="600"
            cy="330"
            rx="585"
            ry="292"
            stroke="var(--orbit-ring-soft)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="1 16"
            style={{ animationDuration: "22s" }}
          />
          {/* Glowing dots travelling around the orbit */}
          <circle className="subject-orbit-traveller" r="6" fill="var(--orbit-dot)">
            <animateMotion
              dur="11s"
              repeatCount="indefinite"
              path="M 75 330 a 525 252 0 1 0 1050 0 a 525 252 0 1 0 -1050 0"
            />
          </circle>
          <circle className="subject-orbit-traveller" r="4.5" fill="var(--orbit-dot)">
            <animateMotion
              dur="15s"
              repeatCount="indefinite"
              path="M 145 330 a 455 208 0 1 1 910 0 a 455 208 0 1 1 -910 0"
            />
          </circle>
          <circle className="subject-orbit-traveller" r="3.5" fill="var(--orbit-dot)">
            <animateMotion
              dur="19s"
              repeatCount="indefinite"
              path="M 15 330 a 585 292 0 1 0 1170 0 a 585 292 0 1 0 -1170 0"
            />
          </circle>
        </svg>

        {/* Twinkling particles */}
        {PARTICLES.map((particle, index) => (
          <span
            key={index}
            aria-hidden="true"
            className="subject-orbit-particle pointer-events-none absolute rounded-full bg-lime-500 shadow-[0_0_10px_2px_rgba(163,230,53,0.55)] dark:bg-lime-300"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
            }}
          />
        ))}

        {/* Centre heading */}
        <div className="relative z-10 mx-auto max-w-2xl px-6 pb-2 pt-10 text-center sm:pt-12 lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:max-w-3xl lg:flex-col lg:items-center lg:justify-center lg:px-4 lg:py-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800 dark:bg-white/5 dark:text-lime-200">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Explore every subject
          </span>
          <h2 className="mt-5 font-heading text-4xl font-bold tracking-tight text-emerald-950 dark:text-white sm:text-5xl lg:text-[clamp(2.75rem,4.4vw,3.75rem)] lg:leading-[1.05]">
            A guide for every subject.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-emerald-900/70 dark:text-emerald-50/70 sm:text-lg sm:leading-8">
            Explore topics through our network of verified tutors. Connect,
            learn, and grow with personalized 1:1 guidance.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-900/5 px-4 py-1.5 text-sm font-medium text-emerald-900 dark:bg-white/5 dark:text-lime-100">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-500 opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-lime-600 dark:bg-lime-300" />
            </span>
            120+ tutors in every subject
          </p>
        </div>

        {/*
         * Subject pills travelling around the heading on an elliptical
         * orbit (desktop). Below lg they form a simple wrapped grid so
         * nothing overlaps. Initial inline positions match the reference
         * image for SSR / reduced-motion.
         */}
        <nav
          aria-label="Browse tuitions by subject"
          className="relative z-20 lg:absolute lg:inset-0"
        >
          <ul className="grid grid-cols-2 gap-3 px-2 pb-10 pt-8 sm:grid-cols-4 lg:relative lg:block lg:h-full lg:p-0">
            {SUBJECTS.map((subject, index) => {
              const { Icon, angle, pill, delay } =
                SUBJECT_ORBIT_CONFIG[subject];
              const href = `/tuitions?subject=${encodeURIComponent(subject)}`;

              return (
                <li
                  key={subject}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  className="subject-orbit-item"
                  style={initialPosition(angle)}
                >
                  <div
                    className="subject-orbit-float"
                    style={{ animationDelay: delay }}
                  >
                    <Link
                      href={href}
                      aria-label={`Browse ${subject} tuitions — 120+ tutors`}
                      style={{ color: "#052e16" }}
                      className={`group flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-br px-5 py-3 text-base font-bold shadow-lg ring-1 ring-emerald-950/10 transition duration-300 hover:scale-105 hover:brightness-95 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime-400/70 motion-reduce:transition-none motion-reduce:hover:scale-100 lg:min-h-14 lg:px-6 lg:text-lg xl:px-7 ${pill}`}
                    >
                      <Icon
                        className="size-5 shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                      {subject}
                      <ArrowUpRight
                        className="size-4 shrink-0 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-70 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}
