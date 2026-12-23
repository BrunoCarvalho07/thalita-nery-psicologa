import { PlansSection } from "@/components/sections/PlansSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Planos e Sessões — Plano Mensal (4 sessões) e Avulsa",
  description:
    "Conheça as modalidades de atendimento online com Thalita Nery: Plano Mensal com 4 sessões e controle de créditos, ou Sessão Avulsa.",
  path: "/planos-e-sessoes",
  keywords: ["valor terapia online", "plano mensal psicologia", "sessão avulsa TCC"],
});

export default function PlanosESessoesPage() {
  return (
    <div className="pt-6">
      <JsonLd data={buildFaqJsonLd()} />
      <div className="mx-auto max-w-4xl px-4 pb-4 pt-8 text-center sm:px-6 lg:px-8">
        <p className="eyebrow">Modalidades</p>
        <h1
          className="mt-3 font-serif text-5xl font-normal leading-tight sm:text-6xl"
          style={{ color: "var(--text)" }}
        >
          Planos e sessões
        </h1>
        <p
          className="mx-auto mt-4 max-w-2xl text-base leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          Informações claras sobre formatos, duração e acompanhamento de créditos no
          Plano Mensal de 4 sessões.
        </p>
      </div>
      <PlansSection />
      <FaqSection />
    </div>
  );
}
