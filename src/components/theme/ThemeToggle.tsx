"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Ativar tema claro (rosé e branco)" : "Ativar tema escuro (rosé e preto)"}
      title={isDark ? "Tema claro (Rosé & Branco)" : "Tema escuro (Rosé & Preto)"}
      className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300"
      style={{
        backgroundColor: "var(--rose-tint)",
        border: "1px solid var(--border)",
        color: "var(--rose-deep)",
      }}
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-[18px] w-[18px] transition-transform duration-300 group-hover:rotate-45" />
        ) : (
          <Moon className="h-[17px] w-[17px] transition-transform duration-300 group-hover:-rotate-12" />
        )
      ) : (
        <span className="h-[17px] w-[17px]" />
      )}
    </button>
  );
}
