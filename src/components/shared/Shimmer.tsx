import type { CSSProperties } from "react";

export function Shimmer({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className={`dashboard-shimmer rounded-md ${className}`}
      style={style}
    />
  );
}
