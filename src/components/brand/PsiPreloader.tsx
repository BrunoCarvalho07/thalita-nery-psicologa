"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

/**
 * Preloader editorial não bloqueante (LCP-safe):
 * - Só exibe na primeira visita da sessão (`sessionStorage`).
 * - Respeita `prefers-reduced-motion`.
 * - Desaparece suavemente em ~1.35s, sem impedir indexação ou esconder o SSR do crawler.
 */
export function PsiPreloader() {
  const [phase, setPhase] = useState<"hidden" | "visible" | "exiting">("hidden");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const alreadySeen = window.sessionStorage.getItem("tn_preloader_seen");
    if (alreadySeen) return;

    window.sessionStorage.setItem("tn_preloader_seen", "1");
    setPhase("visible");
    const root = document.documentElement;
    root.classList.add("preloading");

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
      root.classList.remove("preloading");
    }, 1150);
    const hideTimer = window.setTimeout(() => setPhase("hidden"), 1700);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
      root.classList.remove("preloading");
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center transition-opacity duration-500 ease-out"
      style={{
        backgroundColor: "var(--bg)",
        opacity: phase === "exiting" ? 0 : 1,
        pointerEvents: phase === "exiting" ? "none" : "auto",
      }}
    >
      <div className="relative flex flex-col items-center">
        {/* Soft aura halo */}
        <div
          className="psi-ring-pulse absolute -inset-10 rounded-full blur-3xl"
          style={{ background: "var(--rose-glow)" }}
        />

        {/* Minimalist brain + Psi line-art SVG */}
        <svg
          width="112"
          height="112"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10"
        >
          {/* Outer delicate orbital circle */}
          <circle
            cx="60"
            cy="60"
            r="52"
            stroke="var(--rose)"
            strokeWidth="0.8"
            opacity="0.3"
            className="psi-draw"
          />

          {/* Subtle stylized brain hemispheres (continuous minimal trace) */}
          <path
            d="M52 30C42 29 33 35 32 45C27 48 25 56 29 63C27 71 32 80 41 81C44 86 50 88 56 85"
            stroke="var(--champagne)"
            strokeWidth="1.25"
            strokeLinecap="round"
            opacity="0.7"
            className="psi-draw"
          />
          <path
            d="M68 30C78 29 87 35 88 45C93 48 95 56 91 63C93 71 88 80 79 81C76 86 70 88 64 85"
            stroke="var(--champagne)"
            strokeWidth="1.25"
            strokeLinecap="round"
            opacity="0.7"
            className="psi-draw"
          />

          {/* Signature Psi symbol (Ψ) */}
          <path
            d="M60 28V90M38 41C38 55 47 64 60 64C73 64 82 55 82 41"
            stroke="var(--rose)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="psi-draw"
          />
          <path
            d="M53 90H67"
            stroke="var(--rose)"
            strokeWidth="2"
            strokeLinecap="round"
            className="psi-draw"
          />
        </svg>

        <p
          className="relative z-10 mt-6 font-serif text-2xl tracking-[0.06em]"
          style={{ color: "var(--text)" }}
        >
          {siteConfig.name}
        </p>
        <p
          className="relative z-10 mt-1.5 text-[0.68rem] uppercase tracking-[0.26em]"
          style={{ color: "var(--rose-deep)" }}
        >
          Psicologia Online • TCC
        </p>
      </div>
    </div>
  );
}
