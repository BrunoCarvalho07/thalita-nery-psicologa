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

  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={gradId} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--rose-soft)" />
            <stop offset="50%" stopColor="var(--rose)" />
            <stop offset="100%" stopColor="var(--rose-deep)" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="29" stroke={`url(#${gradId})`} strokeWidth="1.4" opacity="0.72" />
        <circle cx="32" cy="32" r="24" stroke={`url(#${gradId})`} strokeWidth="0.75" opacity="0.34" />
        <path
          d="M32 14V50M17.5 23C17.5 31.8 23.2 37.5 32 37.5C40.8 37.5 46.5 31.8 46.5 23"
          stroke={`url(#${gradId})`}
          strokeWidth="2.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27.5 50H36.5M29 14H35"
          stroke={`url(#${gradId})`}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>

      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className="font-serif text-[1.42rem] font-medium tracking-[0.02em]"
            style={{ color: "var(--text)" }}
          >
            Thalita Nery
          </span>
          <span
            className="mt-1 text-[0.64rem] font-medium uppercase tracking-[0.2em]"
            style={{ color: "var(--text-muted)" }}
          >
            {subtitle}
          </span>
        </span>
      )}
    </span>
  );
}
