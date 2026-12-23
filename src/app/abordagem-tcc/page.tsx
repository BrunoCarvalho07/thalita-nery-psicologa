import { ArrowRight, Brain, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Abordagem TCC — Terapia Cognitivo-Comportamental",
  description:
    "Saiba como funciona a Terapia Cognitivo-Comportamental (TCC), sua base científica e como ela pode apoiar ansiedade, burnout e regulação emocional.",
  path: "/abordagem-tcc",
  keywords: [
    "Terapia Cognitivo-Comportamental",
    "o que é TCC",
    "psicóloga TCC online",
  ],
});

export default function AbordagemTccPage() {
  return (
    <div className="pb-16 pt-10 sm:pt-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow">Abordagem Clínica</p>
        <h1
          className="mt-3 font-serif text-5xl font-normal leading-tight sm:text-6xl"
          style={{ color: "var(--text)" }}
        >
          Terapia Cognitivo-Comportamental (TCC)
        </h1>
        <p
          className="mt-5 max-w-3xl text-lg leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          Uma abordagem ética, colaborativa e fundamentada em evidências que integra
          compreensão emocional e estratégias práticas para o dia a dia.
        </p>

        {/* Conceptual Triad */}
        <ScrollReveal>
          <section
            className="mt-12 rounded-[2rem] p-8 sm:p-10"
            style={{
              backgroundColor: "var(--bg-soft)",
              border: "1px solid var(--border)",
            }}
          >
            <div className="flex items-center gap-3">
              <Brain className="h-6 w-6" style={{ color: "var(--rose-deep)" }} />
              <h2 className="font-serif text-3xl font-normal" style={{ color: "var(--text)" }}>
                A relação entre pensamento, emoção e comportamento
              </h2>
            </div>
            <p
              className="mt-4 text-base leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              A TCC parte do princípio de que não é apenas o evento em si que molda o
              que sentimos, mas a forma como o interpretamos. Ao reconhecer padrões
              automáticos de interpretação, ampliamos a possibilidade de responder com
              mais equilíbrio e flexibilidade.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  title: "Pensamentos",
                  desc: "Crenças e interpretações rápidas que surgem diante de situações cotidianas ou estressoras.",
                },
                {
                  title: "Emoções & Corpo",
                  desc: "Sentimentos como ansiedade, tristeza ou raiva e suas expressões fisiológicas.",
                },
                {
                  title: "Comportamentos",
                  desc: "Ações de enfrentamento, evitação ou reação que retroalimentam o ciclo emocional.",
                },
              ].map((node) => (
                <div
                  key={node.title}
                  className="card-editorial rounded-2xl p-6"
                >
                  <h3 className="font-serif text-2xl font-medium" style={{ color: "var(--rose-deep)" }}>
                    {node.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {node.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        <section className="mt-14 space-y-8">
          <h2 className="font-serif text-3xl font-normal sm:text-4xl" style={{ color: "var(--text)" }}>
            O que esperar ao longo das sessões
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              "Escuta ativa, acolhedora e sem julgamentos.",
              "Definição conjunta de objetivos claros e revisáveis.",
              "Psicoeducação sobre ansiedade, estresse e regulação emocional.",
              "Exercícios práticos entre sessões quando fizer sentido para você.",
              "Revisão cuidadosa de padrões de autocrítica e limites pessoais.",
              "Foco em autonomia progressiva, sem promessas irreais ou atalhos.",
            ].map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 rounded-2xl p-5"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  border: "1px solid var(--border)",
                }}
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0"
                  style={{ color: "var(--rose)" }}
                />
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {point}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-14 flex flex-wrap gap-4">
          <Link
            href="/agendar"
            className="btn-rose inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold"
          >
            Agendar sessão online
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/planos-e-sessoes"
            className="btn-outline-rose inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-medium"
          >
            Conhecer planos
          </Link>
        </div>
      </div>
    </div>
  );
}
