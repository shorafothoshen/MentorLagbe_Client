"use client";

import { useEffect, useRef } from "react";
import type {
  HTMLAttributes,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type MagneticProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  children: ReactNode;
  strength?: number;
};

export function Magnetic({
  children,
  className,
  strength = 0.08,
  style,
  onPointerMove,
  onPointerLeave,
  ...props
}: MagneticProps) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const reduceMotionRef = useRef(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      reduceMotionRef.current = preference.matches;
      if (preference.matches && elementRef.current) {
        elementRef.current.style.setProperty("--magnetic-x", "0px");
        elementRef.current.style.setProperty("--magnetic-y", "0px");
      }
    };

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  const handlePointerMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    onPointerMove?.(event);
    if (event.pointerType === "touch" || reduceMotionRef.current) return;

    const element = elementRef.current;
    if (!element) return;

    const bounds = element.getBoundingClientRect();
    const offsetX = (event.clientX - (bounds.left + bounds.width / 2)) * strength;
    const offsetY = (event.clientY - (bounds.top + bounds.height / 2)) * strength;

    element.style.setProperty("--magnetic-x", `${offsetX}px`);
    element.style.setProperty("--magnetic-y", `${offsetY}px`);
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLSpanElement>) => {
    onPointerLeave?.(event);
    elementRef.current?.style.setProperty("--magnetic-x", "0px");
    elementRef.current?.style.setProperty("--magnetic-y", "0px");
  };

  return (
    <span
      ref={elementRef}
      className={cn(
        "inline-flex transition-transform duration-200 ease-out will-change-transform motion-reduce:transform-none motion-reduce:transition-none",
        className
      )}
      style={{
        ...style,
        transform:
          "translate3d(var(--magnetic-x, 0px), var(--magnetic-y, 0px), 0)",
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      {children}
    </span>
  );
}
