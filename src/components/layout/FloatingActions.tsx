"use client";

import { Instagram } from "lucide-react";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa6";
import { getInstagramUrl, getWhatsAppUrl, siteConfig } from "@/config/site";

export function FloatingActions() {
  const pathname = usePathname();
  if (pathname?.startsWith("/painel")) return null;

  return (
    <aside
      aria-label="Canais rápidos de contato"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
    >
      <a
        href={getInstagramUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Instagram de ${siteConfig.name} (${siteConfig.instagramHandle})`}
        className="float-btn float-instagram"
        style={{ ["--delay" as string]: "500ms" }}
      >
        <span className="float-btn-inner">
          <Instagram className="h-[22px] w-[22px]" aria-hidden="true" />
        </span>
        <span className="float-label" aria-hidden="true">
          {siteConfig.instagramHandle}
        </span>
      </a>

      <a
        href={getWhatsAppUrl(
          `Olá, ${siteConfig.name}! Vim pelo seu site e gostaria de tirar uma dúvida sobre a terapia online.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Conversar pelo WhatsApp com ${siteConfig.name} (${siteConfig.whatsappDisplay})`}
        className="float-btn float-whatsapp"
        style={{ ["--delay" as string]: "650ms" }}
      >
        <span className="float-btn-inner">
          <FaWhatsapp className="h-7 w-7" aria-hidden="true" />
        </span>
        <span className="float-label" aria-hidden="true">
          Fale pelo WhatsApp
        </span>
      </a>
    </aside>
  );
}
