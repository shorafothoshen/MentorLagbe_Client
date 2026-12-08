"use client";

import { useContext } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { StaggerVisibilityContext } from "./StaggerGroup";

type StaggerItemProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function StaggerItem({ children, className, style, ...props }: StaggerItemProps) {
  const isVisible = useContext(StaggerVisibilityContext);

  return (
    <div
      data-visible={isVisible}
      className={cn(
        "h-full transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className
      )}
      style={{
        ...style,
        transitionDelay: isVisible ? "var(--stagger-delay, 0ms)" : undefined,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
