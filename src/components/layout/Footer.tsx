"use client";

import { AlertCircle, Instagram, Lock, Mail, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PsiLogo } from "@/components/brand/PsiLogo";
import { getInstagramUrl, getWhatsAppUrl, siteConfig } from "@/config/site";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/painel")) return null;

  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative mt-24 border-t"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-soft)",
      }}
    >
      {/* Bloco de Crise Obrigatório — Visível em TODAS as páginas */}
      <section
        aria-label="Aviso de emergência e canais públicos de apoio em crise"
        className="border-b"
        style={{
          backgroundColor: "var(--crisis-bg)",
          borderColor: "var(--crisis-border)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-2xl items-start gap-3.5">
              <span
                className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor: "var(--rose-tint)",
                  border: "1px solid var(--border-strong)",
                  color: "var(--rose-deep)",
                }}
              >
                <AlertCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                  Este site não realiza atendimento de urgência ou emergência
                </p>
                <p
                  className="mt-1 text-xs leading-relaxed sm:text-[0.82rem]"
                  style={{ color: "var(--text-muted)" }}
                >
                  A psicoterapia online é agendada previamente e não substitui pronto
                  atendimento. Se você ou alguém próximo estiver em crise emocional aguda
                  ou risco imediato, busque ajuda gratuita e imediata nos canais públicos:
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:shrink-0">
              {siteConfig.crisisChannels.map((ch) => (
                <a
                  key={ch.name}
                  href={ch.href}
                  target={ch.href.startsWith("http") ? "_blank" : undefined}
                  rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex flex-col rounded-2xl px-4 py-3 transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    border: "1px solid var(--border-strong)",
                  }}
                >
                  <span
                    className="inline-flex items-center gap-1.5 text-sm font-bold"
                    style={{ color: "var(--rose-deep)" }}
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {ch.contact}
                  </span>
                  <span
                    className="mt-0.5 text-[0.72rem] font-medium"
                    style={{ color: "var(--text)" }}
                  >
                    {ch.name.split(" — ")[0]}
                  </span>
                  <span
                    className="mt-0.5 text-[0.68rem] leading-snug"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    {ch.detail}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <PsiLogo size={42} withWordmark />
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              Atendimento psicológico 100% online por videochamada, fundamentado na
              Terapia Cognitivo-Comportamental (TCC).
            </p>
            <div
              className="inline-flex flex-col rounded-2xl px-4 py-2.5 text-xs"
              style={{
                backgroundColor: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
              }}
            >
              <span className="font-semibold" style={{ color: "var(--text)" }}>
                {siteConfig.crp}
              </span>
              <span className="mt-0.5">Modalidade: {siteConfig.modality}</span>
            </div>
          </div>

          <div>
            <h2
              className="mb-4 text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--rose-deep)" }}
            >
              Navegação
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/", label: "Início" },
                { href: "/sobre-thalita", label: "Sobre Thalita Nery" },
                { href: "/abordagem-tcc", label: "Abordagem TCC" },
                { href: "/terapia-online", label: "Como funciona online" },
                { href: "/planos-e-sessoes", label: "Planos e sessões" },
                { href: "/blog", label: "Artigos e psicoeducação" },
                { href: "/agendar", label: "Agendar sessão" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:underline"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2
              className="mb-4 text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--rose-deep)" }}
            >
              Contato
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={getWhatsAppUrl("Olá, Thalita! Gostaria de informações sobre o atendimento online.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:underline"
                  style={{ color: "var(--text-muted)" }}
                >
                  <MessageCircle className="h-4 w-4 shrink-0" style={{ color: "var(--rose)" }} />
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2.5 break-all transition-colors hover:underline"
                  style={{ color: "var(--text-muted)" }}
                >
                  <Mail className="h-4 w-4 shrink-0" style={{ color: "var(--rose)" }} />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={getInstagramUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:underline"
                  style={{ color: "var(--text-muted)" }}
                >
                  <Instagram className="h-4 w-4 shrink-0" style={{ color: "var(--rose)" }} />
                  {siteConfig.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2
              className="mb-4 text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--rose-deep)" }}
            >
              Ética & Transparência
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/politica-de-privacidade"
                  className="transition-colors hover:underline"
                  style={{ color: "var(--text-muted)" }}
                >
                  Política de Privacidade (LGPD)
                </Link>
              </li>
              <li>
                <Link
                  href="/termos"
                  className="transition-colors hover:underline"
                  style={{ color: "var(--text-muted)" }}
                >
                  Termos & Política de Reagendamento
                </Link>
              </li>
              <li>
                <Link
                  href="/painel"
                  className="inline-flex items-center gap-1.5 transition-colors hover:underline"
                  style={{ color: "var(--text-subtle)" }}
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Área restrita da psicóloga
                </Link>
              </li>
            </ul>
            <p
              className="mt-4 text-xs leading-relaxed"
              style={{ color: "var(--text-subtle)" }}
            >
              {siteConfig.ePsiNote}
            </p>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center"
          style={{
            borderColor: "var(--border)",
            color: "var(--text-subtle)",
          }}
        >
          <p>
            © {currentYear} {siteConfig.name} — Psicologia Clínica (TCC). Todos os
            direitos reservados.
          </p>
          <p>
            Linguagem ética e responsável em conformidade com o Código de Ética do
            Psicólogo (CFP).
          </p>
        </div>
      </div>
    </footer>
  );
}
