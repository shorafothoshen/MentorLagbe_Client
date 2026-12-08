"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type ScrollProgressProps = {
  className?: string;
  barClassName?: string;
};

export function ScrollProgress({
  className,
  barClassName,
}: ScrollProgressProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frameId = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const nextProgress =
          scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

        setProgress(Math.min(Math.max(nextProgress, 0), 1));
      });
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      className={cn("fixed inset-x-0 top-0 z-[70] h-1 bg-primary/10", className)}
    >
      <div
        className={cn(
          "h-full origin-left bg-primary transition-transform duration-100 ease-out motion-reduce:transition-none",
          barClassName
        )}
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
