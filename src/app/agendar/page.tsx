import { BookingWizard } from "@/components/booking/BookingWizard";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import type { PlanType } from "@/lib/types";

export const metadata = buildPageMetadata({
  title: "Agendar Sessão Online — Psicologia TCC",
  description: `Reserve sua sessão online por videochamada com ${siteConfig.name}. Escolha entre Plano Mensal (4 sessões) ou Sessão Avulsa.`,
  path: "/agendar",
  keywords: ["agendar psicóloga online", "consulta TCC online", "Thalita Nery agenda"],
});

export default async function AgendarPage({
  searchParams,
}: {
  searchParams: Promise<{ plano?: string }>;
}) {
  const sp = await searchParams;
  const initialPlan: PlanType = sp.plano === "MENSAL" ? "MENSAL" : "AVULSA";

  return (
    <div className="pb-16 pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="eyebrow">Agenda online</p>
          <h1
            className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl"
            style={{ color: "var(--text)" }}
          >
            Reserve seu horário com tranquilidade
          </h1>
          <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Escolha o formato, a data e o melhor horário disponível. Tudo em ambiente
            sigiloso e de acordo com a LGPD.
          </p>
        </div>

        <BookingWizard initialPlan={initialPlan} />
      </div>
    </div>
  );
}
