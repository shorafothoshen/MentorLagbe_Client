"use client";

import { useEffect, useRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type FadeInDirection = "up" | "down" | "left" | "right";

type FadeInProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  children: ReactNode;
  delay?: number;
  direction?: FadeInDirection;
};

const hiddenDirection: Record<FadeInDirection, string> = {
  up: "translate-y-6",
  down: "-translate-y-6",
  left: "translate-x-6",
  right: "-translate-x-6",
};

export function FadeIn({
  children,
  delay = 0,
  className,
  direction = "up",
  style,
  ...props
}: FadeInProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      const frameId = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      data-visible={isVisible}
      className={cn(
        "transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        !isVisible && hiddenDirection[direction],
        isVisible ? "translate-x-0 translate-y-0 opacity-100" : "opacity-0",
        className
      )}
      style={{
        ...style,
        transitionDelay: isVisible ? `${Math.max(0, delay)}ms` : undefined,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
