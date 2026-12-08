"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  children: ReactNode;
  duration?: number;
  pauseOnHover?: boolean;
  reverse?: boolean;
};

export function Marquee({
  children,
  className,
  duration = 32,
  pauseOnHover = true,
  reverse = false,
  ...props
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group relative isolate overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-12 before:bg-gradient-to-r before:from-background before:to-transparent before:content-[''] after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-12 after:bg-gradient-to-l after:from-background after:to-transparent after:content-[''] sm:before:w-20 sm:after:w-20",
        className
      )}
      {...props}
    >
      <style>{`
        @keyframes mentorlagbe-marquee {
          to { transform: translate3d(-50%, 0, 0); }
        }
      `}</style>
      <div
        className={cn(
          "flex w-max animate-[mentorlagbe-marquee_32s_linear_infinite] motion-reduce:animate-none",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{
          animationDuration: `${Math.max(1, duration)}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10">
          {children}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10 motion-reduce:hidden"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
