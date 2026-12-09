"use client";

import { useEffect, useRef, useState } from "react";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type CountUpProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
};

export function CountUp({
  to,
  prefix = "",
  suffix = "",
  duration = 1600,
  className,
  ...props
}: CountUpProps) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let frameId = 0;
    let observer: IntersectionObserver | undefined;
    let hasStarted = false;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    const finishCount = () => {
      cancelAnimationFrame(frameId);
      setValue(to);
    };

    const startCount = () => {
      if (hasStarted) return;
      hasStarted = true;

      if (motionPreference.matches || duration <= 0) {
        finishCount();
        return;
      }

      const startTime = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - (1 - progress) ** 3;
        setValue(to * easedProgress);

        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        }
      };

      frameId = requestAnimationFrame(tick);
    };

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches && hasStarted) finishCount();
    };

    motionPreference.addEventListener("change", onMotionPreferenceChange);

    if (!("IntersectionObserver" in window)) {
      startCount();
    } else {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            startCount();
            observer?.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(element);
    }

    return () => {
      cancelAnimationFrame(frameId);
      observer?.disconnect();
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
    };
  }, [duration, to]);

  const formattedValue = new Intl.NumberFormat(undefined, {
    maximumFractionDigits: Number.isInteger(to) ? 0 : 2,
  }).format(value);

  return (
    <span
      ref={elementRef}
      className={cn("tabular-nums", className)}
      aria-label={`${prefix}${new Intl.NumberFormat().format(to)}${suffix}`}
      {...props}
    >
      {prefix}
      {formattedValue}
      {suffix}
    </span>
  );
}
