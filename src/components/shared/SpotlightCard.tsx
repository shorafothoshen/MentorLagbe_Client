"use client";

import { useEffect, useRef } from "react";
import type {
  HTMLAttributes,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type SpotlightCardProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  children: ReactNode;
  maxTilt?: number;
};

export function SpotlightCard({
  children,
  className,
  maxTilt = 4,
  onPointerMove,
  onPointerLeave,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotionRef = useRef(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      reduceMotionRef.current = preference.matches;
      if (preference.matches && cardRef.current) {
        cardRef.current.style.transform = "none";
      }
    };

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    if (event.pointerType === "touch" || reduceMotionRef.current) return;

    const card = cardRef.current;
    if (!card) return;

    const bounds = card.getBoundingClientRect();
    const relativeX = (event.clientX - bounds.left) / bounds.width;
    const relativeY = (event.clientY - bounds.top) / bounds.height;
    const rotateX = (0.5 - relativeY) * maxTilt * 2;
    const rotateY = (relativeX - 0.5) * maxTilt * 2;

    card.style.setProperty("--x", `${relativeX * 100}%`);
    card.style.setProperty("--y", `${relativeY * 100}%`);
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event);
    if (cardRef.current) {
      cardRef.current.style.setProperty("--x", "50%");
      cardRef.current.style.setProperty("--y", "50%");
      cardRef.current.style.transform = "none";
    }
  };

  return (
    <div
      ref={cardRef}
      className={cn(
        "spotlight flex h-full flex-col rounded-2xl border border-border bg-card transition-[transform,box-shadow,border-color] duration-200 ease-out hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5 motion-reduce:transform-none motion-reduce:transition-none",
        className
      )}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      {children}
    </div>
  );
}
