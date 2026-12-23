import { CalendarCheck2, LockKeyhole, MessageSquareHeart, Video } from "lucide-react";
import Link from "next/link";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { siteConfig } from "@/config/site";

const steps = [
  {
    step: "01",
    icon: CalendarCheck2,
    title: "Escolha data e horário",
    text: "Selecione online se prefere Sessão Avulsa ou Plano Mensal (4 sessões) e reserve o horário ideal na agenda.",
  },
  {
    step: "02",
    icon: LockKeyhole,
    title: "Confirmação segura",
    text: "Você concorda com os termos e a política de privacidade (LGPD) e recebe a confirmação com seu protocolo.",
  },
  {
    step: "03",
    icon: Video,
    title: "Link exclusivo da sala",
    text: `Antes do encontro, você recebe o link privado para a videochamada de ${siteConfig.sessionDurationMinutes} minutos.`,
  },
  {
    step: "04",
    icon: MessageSquareHeart,
    title: "Continuidade no seu ritmo",
    text: "Durante o processo, alinhamos metas e estratégias em TCC com acompanhamento claro e acolhedor.",
  },
];

export function OnlineProcessSection() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Atendimento 100% online</p>
            <h2
              className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl"
              style={{ color: "var(--text)" }}
            >
              Simples, sigiloso e de onde você estiver
            </h2>
            <p
              className="mt-4 text-base leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              Você precisa apenas de um espaço reservado, conexão estável e fones de
              ouvido para preservar o seu conforto e privacidade.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.step} delay={idx * 80}>
                <div className="card-editorial relative flex h-full flex-col rounded-3xl p-7">
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: "var(--rose-tint)",
                        color: "var(--rose-deep)",
                      }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className="font-serif text-3xl font-light opacity-55"
                      style={{ color: "var(--rose)" }}
                    >
                      {item.step}
                    </span>
                  </div>
                  <h3
                    className="mt-6 font-serif text-2xl font-medium"
                    style={{ color: "var(--text)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-2.5 text-sm leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.text}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={140}>
          <div className="mt-12 text-center">
            <Link
              href="/terapia-online"
              className="text-sm font-semibold underline underline-offset-4"
              style={{ color: "var(--rose-deep)" }}
            >
              Ver orientações e requisitos técnicos para a sessão online
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
