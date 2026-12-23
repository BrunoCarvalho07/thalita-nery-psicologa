import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Política de Privacidade (LGPD)",
  description: `Política de privacidade e tratamento de dados pessoais do site de ${siteConfig.name}, em conformidade com a LGPD (Lei nº 13.709/2018).`,
  path: "/politica-de-privacidade",
});

export default function PoliticaPrivacidadePage() {
  return (
    <div className="pb-16 pt-10 sm:pt-16">
      <div className="mx-auto max-w-3xl space-y-7 px-4 sm:px-6 lg:px-8">
        <div>
          <p className="eyebrow">Privacidade & LGPD</p>
          <h1 className="mt-3 font-serif text-4xl font-normal sm:text-5xl" style={{ color: "var(--text)" }}>
            Política de Privacidade
          </h1>
          <p className="mt-2 text-xs" style={{ color: "var(--text-subtle)" }}>
            Última atualização: dezembro de 2026 • Controladora: {siteConfig.name} ({siteConfig.crp})
          </p>
        </div>

        {[
          {
            title: "1. Finalidade da coleta de dados",
            body: "Coletamos apenas as informações estritamente necessárias para realizar e confirmar seu agendamento de psicoterapia online: nome completo, e-mail, número de WhatsApp/telefone, data/horário escolhido e eventual observação opcional enviada por você.",
          },
          {
            title: "2. Base legal e sigilo profissional",
            body: "O tratamento de dados segue a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD), mediante consentimento expresso no formulário de agendamento, e observa o sigilo ético previsto no Código de Ética Profissional do Psicólogo (CFP).",
          },
          {
            title: "3. Compartilhamento e infraestrutura",
            body: "Seus dados de agendamento nunca são vendidos ou cedidos para marketing de terceiros. Podem transitar apenas por operadores técnicos essenciais (hospedagem segura, serviço de envio de e-mail e API/webhook de notificação ao WhatsApp profissional da psicóloga).",
          },
          {
            title: "4. Armazenamento e segurança",
            body: "Adotamos medidas técnicas de segurança (conexão criptografada HTTPS, controle de acesso autenticado ao painel administrativo, cookies HTTP-only e minimização de dados). Recomenda-se não enviar relatos clínicos sensíveis ou detalhados pelo campo de observação inicial.",
          },
          {
            title: "5. Direitos do titular",
            body: `Você pode solicitar confirmação de tratamento, correção ou exclusão de seus dados cadastrais (respeitadas as obrigações legais de guarda de prontuário previstas pelo CFP) entrando em contato pelo e-mail ${siteConfig.email}.`,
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
