import { Brain, Compass, HeartHandshake, Layers } from "lucide-react";
import Link from "next/link";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const pillars = [
  {
    icon: Brain,
    title: "Compreensão dos padrões",
    description:
      "Identificamos juntos pensamentos automáticos e crenças que influenciam emoções e decisões no cotidiano.",
  },
  {
    icon: Layers,
    title: "Processo estruturado e flexível",
    description:
      "Cada sessão tem direção clara e objetivos compartilhados, preservando espaço genuíno para o que você traz na semana.",
  },
  {
    icon: Compass,
    title: "Recursos práticos",
    description:
      "Desenvolvemos estratégias aplicáveis entre as sessões para fortalecer autonomia emocional e clareza diante de desafios.",
  },
  {
    icon: HeartHandshake,
    title: "Aliança terapêutica ética",
    description:
      "A relação terapêutica acontece com transparência, sigilo profissional e respeito absoluto à sua história.",
  },
];

export function ApproachTccSection() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Abordagem clínica</p>
              <h2
                className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl"
                style={{ color: "var(--text)" }}
              >
                Terapia Cognitivo-Comportamental (TCC)
              </h2>
            </div>
            <Link
              href="/abordagem-tcc"
              className="btn-outline-rose inline-flex shrink-0 items-center justify-center rounded-full px-6 py-3 text-sm font-medium"
            >
              Entender em detalhes
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={idx * 70}>
                <article className="card-editorial group flex h-full flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5">
                  <span
                    className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                    style={{
                      backgroundColor: "var(--rose-tint)",
                      color: "var(--rose-deep)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3
                    className="font-serif text-2xl font-medium"
                    style={{ color: "var(--text)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.description}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
