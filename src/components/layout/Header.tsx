"use client";

import { Calendar, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PsiLogo } from "@/components/brand/PsiLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Oculta header institucional dentro do painel restrito
  if (pathname?.startsWith("/painel")) return null;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "py-2.5" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6",
            scrolled ? "glass-surface shadow-[var(--shadow-soft)]" : "border border-transparent"
          )}
          style={{
            backgroundColor: scrolled ? "var(--surface-strong)" : "transparent",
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
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm font-medium transition-colors"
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

          <div className="flex items-center gap-2.5">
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
              style={{
                backgroundColor: "var(--rose-tint)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <nav
            aria-label="Menu mobile"
            className="glass-surface mt-3 rounded-3xl p-5 shadow-[var(--shadow-soft)] lg:hidden"
            style={{ backgroundColor: "var(--surface-strong)" }}
          >
            <div className="flex flex-col gap-1.5">
              {siteConfig.nav.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/" && pathname?.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-2xl px-4 py-3 text-base font-medium transition-colors"
                    style={{
                      color: active ? "var(--rose-deep)" : "var(--text)",
                      backgroundColor: active ? "var(--rose-tint)" : "transparent",
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="my-2 h-px" style={{ backgroundColor: "var(--border)" }} />

              <Link
                href="/agendar"
                className="btn-rose inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Agendar sessão online
              </Link>

              <Link
                href="/painel"
                className="mt-1 rounded-2xl px-4 py-2.5 text-center text-xs font-medium"
                style={{ color: "var(--text-subtle)" }}
              >
                Área da Psicóloga
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
