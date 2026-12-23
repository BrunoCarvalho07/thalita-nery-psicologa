import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface PsiLogoProps {
  className?: string;
  size?: number;
  withWordmark?: boolean;
  subtitle?: string;
}

export function PsiLogo({
  className,
  size = 38,
  withWordmark = false,
  subtitle = "Psicologia • TCC",
}: PsiLogoProps) {
  const gradId = useId().replace(/:/g, "");
  const [firstName, ...rest] = "Thalita Nery".split(" ");

  return (
    <span className={cn("inline-flex select-none items-center gap-2.5 sm:gap-3", className)}>
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className="shrink-0">
        <defs>
          <linearGradient id={gradId} x1="10" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d9859c" />
            <stop offset="100%" stopColor="#8c3b53" />
          </linearGradient>
        </defs>
        {/* Anel externo, gira ao passar o mouse */}
        <circle
          className="logo-ring"
          cx="32"
          cy="32"
          r="30.5"
          stroke="var(--rose)"
          strokeWidth="1.2"
          strokeDasharray="70 14 8 14"
          strokeLinecap="round"
        />
        <circle cx="32" cy="32" r="25.5" fill={`url(#${gradId})`} />
        <path
          d="M21 23.5c0 8.5 4.3 13 11 13s11-4.5 11-13M32 18.5v27M27 45.5h10"
          stroke="#fffbfc"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {withWordmark && (
        <span className="flex flex-col whitespace-nowrap leading-none">
          <span
            className="font-serif text-[1.32rem] font-medium tracking-[0.01em] sm:text-[1.5rem]"
            style={{ color: "var(--text)" }}
          >
            {firstName}{" "}
            <em className="italic" style={{ color: "var(--rose-deep)" }}>
              {rest.join(" ")}
            </em>
          </span>
          <span
            className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.24em]"
            style={{ color: "var(--text-muted)" }}
          >
            {subtitle}
          </span>
        </span>
      )}
    </span>
  );
}
