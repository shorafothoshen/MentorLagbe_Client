"use client";

import { Children, createContext, useEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const StaggerVisibilityContext = createContext(true);

type StaggerGroupProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  staggerDelay?: number;
};

export function StaggerGroup({
  children,
  className,
  staggerDelay = 80,
  ...props
}: StaggerGroupProps) {
  const groupRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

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
      { threshold: 0.08 }
    );

    observer.observe(group);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={groupRef}
      className={cn("grid", className)}
      data-visible={isVisible}
      {...props}
    >
      <StaggerVisibilityContext.Provider value={isVisible}>
        {Children.map(children, (child, index) => (
          <div
            className="contents"
            style={
              {
                "--stagger-delay": `${Math.max(0, staggerDelay) * index}ms`,
              } as CSSProperties
            }
          >
            {child}
          </div>
        ))}
      </StaggerVisibilityContext.Provider>
    </div>
  );
}
