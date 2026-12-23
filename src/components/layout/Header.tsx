"use client";

import { Calendar } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PsiLogo } from "@/components/brand/PsiLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current?.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Menu aberto: trava a rolagem, fecha com Esc ou ao virar desktop
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isNavItemActive = (href: string) =>
    pathname === href || (href !== "/" && Boolean(pathname?.startsWith(href)));

  // Oculta header institucional dentro do painel restrito
  if (pathname?.startsWith("/painel")) return null;

  return (
    <header
      data-open={open}
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "py-2.5" : "py-4"
      )}
    >
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <div className="menu-backdrop lg:hidden" aria-hidden="true" onClick={() => setOpen(false)} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between gap-2 rounded-full px-2.5 py-2 transition-all duration-300 sm:px-6 sm:py-2.5",
            scrolled || open ? "glass-surface shadow-[var(--shadow-soft)]" : "border border-transparent"
          )}
          style={{
            backgroundColor: scrolled || open ? "var(--surface-strong)" : "transparent",
          }}
        >
          <Link
            href="/"
            className="focus-visible:rounded-full"
            aria-label={`${siteConfig.name} — Página inicial`}
          >
            <PsiLogo size={38} withWordmark />
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-1 lg:flex"
          >
            {siteConfig.nav.map((item) => {
              const active = isNavItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="nav-link rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-4"
                  style={{
                    color: active ? "var(--rose-deep)" : "var(--text-muted)",
                    backgroundColor: active ? "var(--rose-tint)" : "transparent",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <ThemeToggle />

            <Link
              href="/agendar"
              className="btn-rose hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium sm:inline-flex"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Agendar sessão
            </Link>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full lg:hidden"
              style={{
                backgroundColor: "var(--rose-tint)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
            >
              <span className="burger" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer — sempre no DOM para animar abertura e fechamento */}
        <nav
          id="menu-mobile"
          aria-label="Menu mobile"
          inert={!open}
          className="menu-panel glass-surface rounded-3xl p-4 shadow-[var(--shadow-3d)] lg:hidden"
          style={{ backgroundColor: "var(--surface-strong)" }}
        >
          <div className="flex flex-col gap-1">
            {siteConfig.nav.map((item, i) => {
              const active = isNavItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className="menu-item rounded-2xl px-4 py-3 font-serif text-[1.4rem]"
                  style={{
                    ["--i" as string]: i,
                    color: active ? "var(--rose-deep)" : "var(--text)",
                    backgroundColor: active ? "var(--rose-tint)" : "transparent",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}

            <div
              className="menu-item mt-2 flex flex-col border-t pt-3"
              style={{ ["--i" as string]: siteConfig.nav.length, borderColor: "var(--border)" }}
            >
              <Link
                href="/agendar"
                onClick={() => setOpen(false)}
                className="btn-rose inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Agendar sessão online
              </Link>

              <Link
                href="/painel"
                onClick={() => setOpen(false)}
                className="mt-1 rounded-2xl px-4 py-2.5 text-center text-xs font-medium"
                style={{ color: "var(--text-subtle)" }}
              >
                Área da Psicóloga
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
