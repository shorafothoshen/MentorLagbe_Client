import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FadeIn } from "./FadeIn";

type SectionHeadingProps = {
  label?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  eyebrow?: string;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  label,
  title,
  subtitle,
  eyebrow,
  description,
  align = "left",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const headingLabel = label ?? eyebrow;
  const headingSubtitle = subtitle ?? description;
  const centered = align === "center";

  return (
    <FadeIn className={cn("max-w-3xl", centered && "mx-auto text-center", className)}>
      {headingLabel && (
        <span className="mb-4 inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-semibold tracking-wide text-primary">
          {headingLabel}
        </span>
      )}
      <h2
        className={cn(
          "font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl",
          titleClassName
        )}
      >
        {title}
      </h2>
      {headingSubtitle && (
        <p
          className={cn(
            "mt-3 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg",
            centered && "mx-auto"
          )}
        >
          {headingSubtitle}
        </p>
      )}
    </FadeIn>
  );
}
