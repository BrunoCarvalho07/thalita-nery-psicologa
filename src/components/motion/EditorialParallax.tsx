"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EditorialParallaxProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Parallax contido e suave baseado em scroll, com respeito a prefers-reduced-motion.
 */
export function EditorialParallax({
  children,
  className,
  strength = 26,
}: EditorialParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      const progress = (rect.top + rect.height / 2 - viewportH / 2) / viewportH;
      const clamped = Math.max(-1, Math.min(1, progress));
      setOffset(clamped * strength);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [strength]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <div
        style={{
          transform: `translate3d(0, ${offset.toFixed(1)}px, 0)`,
          transition: "transform 0.12s ease-out",
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}
