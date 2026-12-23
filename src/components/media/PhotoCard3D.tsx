"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface PhotoCard3DProps {
  src: string;
  alt: string;
  priority?: boolean;
  badgeText?: string;
  floatingLabel?: string;
  floatingSublabel?: string;
  aspectClassName?: string;
  className?: string;
  floatAnimation?: boolean;
}

/**
 * Moldura fotográfica 3D refinada com:
 * - Perspectiva e tilt suave ao mover o mouse (desabilitado em touch / reduced-motion)
 * - Camadas de profundidade (Z-axis) com borda rosé translúcida e reflexo especular sutil
 * - Otimização automática via `next/image`
 */
export function PhotoCard3D({
  src,
  alt,
  priority = false,
  badgeText,
  floatingLabel,
  floatingSublabel,
  aspectClassName = "aspect-[4/5]",
  className,
  floatAnimation = true,
}: PhotoCard3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const handleMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || e.pointerType !== "mouse") return;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const ry = (x - 0.5) * 11; // máx ±5.5°
      const rx = (0.5 - y) * 9;  // máx ±4.5°
      setTilt({ rx, ry, gx: x * 100, gy: y * 100, active: true });
    },
    [reducedMotion]
  );

  const handleLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  }, []);

  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[440px]",
        floatAnimation && !reducedMotion && "float-gentle",
        className
      )}
      style={{ perspective: "1200px" }}
    >
      {/* Back offset sculptural frame for realistic depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 -rotate-2 rounded-[2.2rem] transition-transform duration-500 ease-out"
        style={{
          border: "1px solid var(--border-strong)",
          background:
            "linear-gradient(145deg, var(--rose-tint), transparent 65%)",
          transform: tilt.active
            ? `translate3d(${-tilt.ry * 1.1}px, ${tilt.rx * 1.1}px, -40px) rotate(-2.5deg)`
            : "translate3d(10px, 12px, -40px) rotate(-2deg)",
        }}
      />

      {/* Ambient rosé halo underneath */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full blur-3xl opacity-60 transition-opacity duration-500"
        style={{
          background: "var(--rose-glow)",
          opacity: tilt.active ? 0.85 : 0.45,
        }}
      />

      {/* Interactive 3D Stage */}
      <div
        ref={containerRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className={cn(
          "relative overflow-hidden rounded-[2rem] transition-transform duration-300 ease-out",
          aspectClassName
        )}
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.active ? 1.015 : 1})`,
          boxShadow: "var(--shadow-3d)",
          border: "1px solid var(--border-strong)",
          backgroundColor: "var(--bg-soft)",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 42vw, 440px"
          className="object-cover object-center transition-transform duration-700 ease-out"
          style={{
            transform: tilt.active ? "scale(1.04)" : "scale(1.01)",
          }}
        />

        {/* Delicate editorial vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,10,12,0.02) 45%, rgba(16,10,12,0.34) 100%)",
          }}
        />

        {/* Specular highlight reflection reacting to pointer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 0.52 : 0,
            background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,244,247,0.45), transparent 58%)`,
          }}
        />

        {/* Top hairline sheen border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[10px] rounded-[1.5rem]"
          style={{
            border: "1px solid rgba(255,255,255,0.28)",
          }}
        />

        {/* Optional top-left translucent badge */}
        {badgeText && (
          <div
            className="absolute left-5 top-5 z-10 rounded-full px-3.5 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.16em] backdrop-blur-md"
            style={{
              backgroundColor: "rgba(255,251,252,0.82)",
              color: "#6e3245",
              border: "1px solid rgba(196,109,133,0.32)",
            }}
          >
            {badgeText}
          </div>
        )}
      </div>

      {/* Floating depth glass caption card */}
      {(floatingLabel || floatingSublabel) && (
        <div
          className="glass-surface relative z-20 -mt-12 ml-4 mr-4 flex items-center gap-3.5 rounded-2xl px-4 py-3.5 sm:absolute sm:-bottom-5 sm:-left-6 sm:right-auto sm:mt-0 sm:max-w-[320px]"
          style={{
            boxShadow: "var(--shadow-soft)",
            transform: tilt.active
              ? `translate3d(${tilt.ry * 1.4}px, ${-tilt.rx * 1.2}px, 34px)`
              : "translate3d(0, 0, 24px)",
            transition: "transform 0.3s ease-out",
          }}
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-serif text-xl font-semibold"
            style={{
              backgroundColor: "var(--rose-tint)",
              color: "var(--rose-deep)",
              border: "1px solid var(--border)",
            }}
            aria-hidden="true"
          >
            Ψ
          </span>
          <div className="min-w-0">
            {floatingLabel && (
              <p
                className="text-sm font-semibold leading-snug"
                style={{ color: "var(--text)" }}
              >
                {floatingLabel}
              </p>
            )}
            {floatingSublabel && (
              <p
                className="text-xs leading-snug"
                style={{ color: "var(--text-muted)" }}
              >
                {floatingSublabel}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
