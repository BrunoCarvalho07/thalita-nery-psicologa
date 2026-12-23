"use client";

import { Instagram, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { getInstagramUrl, getWhatsAppUrl, siteConfig } from "@/config/site";

export function FloatingActions() {
  const pathname = usePathname();
  if (pathname?.startsWith("/painel")) return null;

  return (
    <aside
      aria-label="Canais rápidos de contato"
      className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6"
    >
      <a
        href={getInstagramUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Instagram de ${siteConfig.name} (${siteConfig.instagramHandle})`}
        title={`Instagram: ${siteConfig.instagramHandle}`}
        className="glass-surface group inline-flex h-12 w-12 items-center justify-center rounded-full shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:scale-105"
        style={{
          color: "var(--rose-deep)",
          borderColor: "var(--border-strong)",
        }}
      >
        <Instagram className="h-5 w-5" aria-hidden="true" />
      </a>

      <a
        href={getWhatsAppUrl(
          `Olá, ${siteConfig.name}! Vim pelo seu site e gostaria de tirar uma dúvida sobre a terapia online.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Conversar pelo WhatsApp com ${siteConfig.name} (${siteConfig.whatsappDisplay})`}
        title={`WhatsApp: ${siteConfig.whatsappDisplay}`}
        className="btn-rose group inline-flex h-13 items-center gap-2 rounded-full px-4 shadow-[var(--shadow-3d)] transition-all duration-300 hover:-translate-y-1"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden text-xs font-semibold tracking-wide sm:inline">
          WhatsApp
        </span>
      </a>
    </aside>
  );
}
