"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Navegadores sem View Transitions (ou movimento reduzido) trocam direto.
    if (reduced || !document.startViewTransition) {
      setTheme(next);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const root = document.documentElement;
    root.classList.add("theme-vt");

    const transition = document.startViewTransition(() => {
      root.classList.toggle("dark", next === "dark");
      root.classList.toggle("light", next === "light");
      root.style.colorScheme = next;
      flushSync(() => setTheme(next));
    });

    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 750,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {});
    transition.finished.finally(() => root.classList.remove("theme-vt"));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Ativar tema claro (rosé e branco)" : "Ativar tema escuro (rosé e preto)"}
      title={isDark ? "Tema claro (Rosé & Branco)" : "Tema escuro (Rosé & Preto)"}
      className="group relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 hover:scale-110 active:scale-95"
      style={{
        backgroundColor: "var(--rose-tint)",
        border: "1px solid var(--border)",
        color: "var(--rose-deep)",
      }}
    >
      {mounted ? (
        <span key={resolvedTheme} className="theme-icon flex">
          {isDark ? (
            <Sun className="h-[18px] w-[18px] transition-transform duration-500 group-hover:rotate-90" />
          ) : (
            <Moon className="h-[17px] w-[17px] transition-transform duration-500 group-hover:-rotate-12" />
          )}
        </span>
      ) : (
        <span className="h-[17px] w-[17px]" />
      )}
    </button>
  );
}
