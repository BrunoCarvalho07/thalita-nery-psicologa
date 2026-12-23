"use client";

import { ArrowUp, Calendar, Instagram, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa6";
import { PsiLogo } from "@/components/brand/PsiLogo";
import { getInstagramUrl, getWhatsAppUrl, siteConfig } from "@/config/site";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/sobre-thalita", label: "Sobre Thalita Nery" },
  { href: "/abordagem-tcc", label: "Abordagem TCC" },
  { href: "/terapia-online", label: "Como funciona online" },
  { href: "/planos-e-sessoes", label: "Planos e sessões" },
  { href: "/blog", label: "Artigos e psicoeducação" },
];

const legalLinks = [
  { href: "/politica-de-privacidade", label: "Política de Privacidade (LGPD)" },
  { href: "/termos", label: "Termos e reagendamento" },
];

function ColumnTitle({ children }: { children: string }) {
  return (
    <h2
      className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em]"
      style={{ color: "var(--rose-deep)" }}
    >
      {children}
    </h2>
  );
}

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/painel")) return null;

  const whatsappUrl = getWhatsAppUrl("Olá, Thalita! Gostaria de informações sobre o atendimento online.");

  return (
    <footer className="relative mt-20 border-t" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-soft)" }}>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-px h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--rose), transparent)" }}
      />

      <div className="mx-auto max-w-7xl px-4 pb-32 pt-12 sm:px-6 lg:px-8 lg:pb-10">
        {/* Convite */}
        <div
          className="flex flex-col items-center justify-between gap-6 rounded-[2rem] px-6 py-8 text-center sm:px-10 lg:flex-row lg:text-left"
          style={{ backgroundColor: "var(--bg-elevated)", border: "1px solid var(--border)", boxShadow: "var(--shadow-soft)" }}
        >
          <div>
            <p className="font-serif text-[1.75rem] leading-tight sm:text-3xl" style={{ color: "var(--text)" }}>
              Quando fizer sentido para você, vamos conversar.
            </p>
            <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
              Sessões de {siteConfig.sessionDurationMinutes} minutos, {siteConfig.modality}.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:shrink-0 sm:flex-row">
            <Link href="/agendar" className="btn-rose inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Agendar sessão
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-rose inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              Tirar uma dúvida
            </a>
          </div>
        </div>

        {/* Colunas */}
        <div className="mt-14 grid grid-cols-1 gap-10 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
          <div className="flex flex-col items-center gap-4 sm:items-start">
            <Link href="/" aria-label={`${siteConfig.name} — Página inicial`} className="text-left">
              <PsiLogo size={44} withWordmark />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Atendimento psicológico 100% online por videochamada, fundamentado na Terapia
              Cognitivo-Comportamental (TCC).
            </p>
            <p className="text-xs font-semibold tracking-wide" style={{ color: "var(--text)" }}>
              {siteConfig.crp}
            </p>
            <div className="flex gap-3">
              <a href={getInstagramUrl()} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-btn">
                <Instagram className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="social-btn">
                <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
              <a href={`mailto:${siteConfig.email}`} aria-label="E-mail" className="social-btn">
                <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Navegação do rodapé">
            <ColumnTitle>Navegação</ColumnTitle>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <ColumnTitle>Contato</ColumnTitle>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="footer-link">
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="footer-link break-all">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={getInstagramUrl()} target="_blank" rel="noopener noreferrer" className="footer-link">
                  {siteConfig.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <ColumnTitle>Transparência</ColumnTitle>
            <ul className="space-y-2.5 text-sm">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/painel" className="footer-link">
                  <Lock className="mr-1.5 inline h-3.5 w-3.5 align-[-2px]" aria-hidden="true" />
                  Área restrita
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Aviso de crise — discreto, presente em todas as páginas */}
        <aside
          aria-label="Aviso de emergência e canais públicos de apoio em crise"
          className="mt-12 flex flex-col items-center justify-between gap-3 border-t pt-5 text-center text-xs leading-relaxed md:flex-row md:text-left"
          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
        >
          <p>Este site não realiza atendimento de urgência ou emergência. Em crise, procure:</p>
          <ul className="flex flex-wrap justify-center gap-2 md:shrink-0">
            {siteConfig.crisisChannels.map((ch) => {
              const external = ch.href.startsWith("http");
              const label = ch.name.split(" — ")[0];
              return (
                <li key={ch.name}>
                  <a
                    href={ch.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    title={ch.detail}
                    className="inline-flex items-center rounded-full px-3 py-1.5 transition-colors hover:bg-[var(--rose-tint)]"
                    style={{ border: "1px solid var(--border)" }}
                  >
                    {label}
                    {!external && (
                      <strong className="ml-1.5 font-semibold" style={{ color: "var(--text)" }}>
                        {ch.contact}
                      </strong>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Linha final */}
        <div
          className="mt-5 flex flex-col items-center justify-between gap-4 border-t pt-5 text-center text-xs sm:flex-row sm:text-left"
          style={{ borderColor: "var(--border)", color: "var(--text-subtle)" }}
        >
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
            </p>
            <p>{siteConfig.ePsiNote}</p>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            className="btn-outline-rose inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 font-medium lg:mr-20"
          >
            Voltar ao topo
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
