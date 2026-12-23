import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Termos de Atendimento e Política de Reagendamento",
  description: `Termos de uso, modalidade online, cancelamento, reagendamento e aviso de não emergência do consultório online de ${siteConfig.name}.`,
  path: "/termos",
});

export default function TermosPage() {
  return (
    <div className="pb-16 pt-10 sm:pt-16">
      <div className="mx-auto max-w-3xl space-y-7 px-4 sm:px-6 lg:px-8">
        <div>
          <p className="eyebrow">Transparência</p>
          <h1 className="mt-3 font-serif text-4xl font-normal sm:text-5xl" style={{ color: "var(--text)" }}>
            Termos de Atendimento
          </h1>
          <p className="mt-2 text-xs" style={{ color: "var(--text-subtle)" }}>
            Responsável técnica: {siteConfig.name} • {siteConfig.crp}
          </p>
        </div>

        {[
          {
            title: "1. Natureza do serviço",
            body: `Os atendimentos psicológicos são realizados exclusivamente na modalidade ${siteConfig.modality}, com duração média de ${siteConfig.sessionDurationMinutes} minutos, fundamentados na Terapia Cognitivo-Comportamental (TCC).`,
          },
          {
            title: "2. Plano Mensal e Sessão Avulsa",
            body: "O Plano Mensal contempla 4 sessões por ciclo mensal, com controle de créditos restantes e prioridade de horário semanal. A Sessão Avulsa refere-se a um encontro pontual, sem fidelidade ou renovação automática.",
          },
          {
            title: "3. Cancelamento, atrasos e reagendamento",
            body: `${siteConfig.cancellationPolicy} Em caso de atraso do paciente, o horário de término é mantido para preservar o agendamento seguinte.`,
          },
          {
            title: "4. Limitações de emergência",
            body: "Este site e o agendamento online não constituem serviço de urgência, emergência ou atendimento imediato em crise. Em situações de risco agudo, procure imediatamente o CVV (188 — gratuito e 24h), SAMU (192), CAPS ou unidade de saúde de emergência mais próxima.",
          },
          {
            title: "5. Contato e dúvidas",
            body: `Para esclarecimentos sobre estes termos, envie um e-mail para ${siteConfig.email} ou utilize o WhatsApp ${siteConfig.whatsappDisplay}.`,
          },
        ].map((sec) => (
          <section key={sec.title} className="space-y-2.5">
            <h2 className="font-serif text-2xl font-medium" style={{ color: "var(--text)" }}>
              {sec.title}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {sec.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
