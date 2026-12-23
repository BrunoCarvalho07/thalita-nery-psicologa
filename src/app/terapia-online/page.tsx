import { ArrowRight, Headphones, Laptop, Lock, Wifi } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terapia Online por Videochamada — Como Funciona",
  description:
    "Entenda como funcionam as sessões de psicoterapia 100% online por videochamada, sigilo, requisitos técnicos e orientações de preparo.",
  path: "/terapia-online",
  keywords: ["terapia online", "videochamada psicologia", "atendimento psicológico online"],
});

export default function TerapiaOnlinePage() {
  return (
    <div className="pb-16 pt-10 sm:pt-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow">Modalidade 100% online</p>
        <h1
          className="mt-3 font-serif text-5xl font-normal leading-tight sm:text-6xl"
          style={{ color: "var(--text)" }}
        >
          Psicoterapia por videochamada com conforto e sigilo
        </h1>
        <p
          className="mt-5 max-w-3xl text-lg leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          As sessões têm duração de {siteConfig.sessionDurationMinutes} minutos e são
          conduzidas ao vivo em sala virtual privada, preservando integralmente o
          sigilo e a qualidade do encontro clínico.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {[
            {
              icon: Laptop,
              title: "Dispositivo adequado",
              desc: "Você pode participar pelo celular, tablet ou computador com câmera e microfone funcionais.",
            },
            {
              icon: Headphones,
              title: "Privacidade sonora",
              desc: "O uso de fones de ouvido e a escolha de um ambiente reservado ajudam você a falar com tranquilidade.",
            },
            {
              icon: Wifi,
              title: "Conexão estável",
              desc: "Prefira Wi-Fi ou rede móvel estável. Caso haja queda momentânea, retomamos pelo canal combinado.",
            },
            {
              icon: Lock,
              title: "Ética e regulamentação",
              desc: siteConfig.ePsiNote,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="card-editorial rounded-3xl p-7">
                <span
                  className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: "var(--rose-tint)",
                    color: "var(--rose-deep)",
                  }}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="font-serif text-2xl font-medium" style={{ color: "var(--text)" }}>
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div
          className="mt-12 rounded-3xl p-8"
          style={{
            backgroundColor: "var(--bg-soft)",
            border: "1px solid var(--border)",
          }}
        >
          <h2 className="font-serif text-3xl font-normal" style={{ color: "var(--text)" }}>
            Política de cancelamento e reagendamento
          </h2>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {siteConfig.cancellationPolicy} Em situações de imprevisto grave ou
            emergência, basta avisar assim que possível pelos canais de contato.
          </p>
        </div>

        <div className="mt-12">
          <Link
            href="/agendar"
            className="btn-rose inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold"
          >
            Ver horários disponíveis
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
