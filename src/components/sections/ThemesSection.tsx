import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const themes = [
  {
    number: "01",
    title: "Ansiedade e preocupação excessiva",
    summary:
      "Acolhimento e estratégias para compreender ciclos de alerta constante, antecipação catastrófica e tensão física.",
    href: "/blog/ansiedade-no-cotidiano-como-a-tcc-ajuda-a-organizar-pensamentos",
  },
  {
    number: "02",
    title: "Burnout e sobrecarga profissional",
    summary:
      "Cuidado voltado à exaustão, autocobrança rígida, perfeccionismo e construção de limites sustentáveis.",
    href: "/blog/burnout-e-esgotamento-profissional-sinais-de-alerta-e-limites",
  },
  {
    number: "03",
    title: "Regulação emocional",
    summary:
      "Desenvolvimento de recursos para reconhecer, nomear e atravessar emoções intensas com mais equilíbrio.",
    href: "/blog/regulacao-emocional-acolher-sem-reprimir-ou-transbordar",
  },
  {
    number: "04",
    title: "Autoestima e relacionamentos",
    summary:
      "Revisão de padrões de autocrítica, comunicação assertiva e fronteiras afetivas saudáveis.",
    href: "/agendar",
  },
];

export function ThemesSection() {
  return (
    <section
      className="relative py-20 sm:py-28"
      style={{ backgroundColor: "var(--bg-soft)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="eyebrow">Demandas acompanhadas</p>
            <h2
              className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl"
              style={{ color: "var(--text)" }}
            >
              Temas frequentes na clínica online
            </h2>
            <p
              className="mt-4 text-base leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              Cada pessoa traz uma história única. Os tópicos abaixo ilustram frentes
              comuns trabalhadas de forma individualizada e ética em TCC.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {themes.map((theme, idx) => (
            <ScrollReveal key={theme.number} delay={idx * 75}>
              <Link
                href={theme.href}
                className="card-editorial group flex h-full flex-col justify-between rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="font-serif text-2xl italic"
                      style={{ color: "var(--rose)" }}
                    >
                      {theme.number}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: "var(--rose-deep)" }}
                      aria-hidden="true"
                    />
                  </div>
                  <h3
                    className="mt-5 font-serif text-3xl font-normal"
                    style={{ color: "var(--text)" }}
                  >
                    {theme.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {theme.summary}
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
