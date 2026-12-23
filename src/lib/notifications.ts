import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import {
  recordNotificationLog,
  updateNotificationLog,
} from "@/lib/store";
import {
  formatCurrencyBRL,
  formatDateBR,
  formatPhoneBR,
  normalizePhoneDigits,
} from "@/lib/utils";
import type { EnrichedAppointment, NotificationLogRecord } from "@/lib/types";

const MAX_RETRIES = 3;

async function sleep(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

function buildBookingSummaryText(app: EnrichedAppointment): string {
  const planLabel =
    app.planType === "MENSAL"
      ? `Plano Mensal (4 sessões/mês)${
          app.subscription
            ? ` • ${app.subscription.sessionsRemaining}/${app.subscription.sessionsPerCycle} crédito(s) restante(s)`
            : ""
        }`
      : "Sessão Avulsa";

  const lines = [
    `Novo agendamento online — ${siteConfig.name}`,
    `Protocolo: ${app.protocol}`,
    `Paciente: ${app.patient.fullName}`,
    `E-mail: ${app.patient.email}`,
    `WhatsApp: ${formatPhoneBR(app.patient.phone)}`,
    `Data: ${formatDateBR(app.date)} às ${app.time} (horário de Brasília)`,
    `Modalidade: ${app.modality} (${app.durationMin} min)`,
    `Plano: ${planLabel}`,
    `Valor ref.: ${formatCurrencyBRL(app.priceCents)}`,
  ];

  if (app.patientNote) {
    lines.push(`Observação do paciente: ${app.patientNote}`);
  }
  lines.push("Status inicial: Pendente de confirmação final.");
  return lines.join("\n");
}

function buildEmailHtml(app: EnrichedAppointment): string {
  const planLabel =
    app.planType === "MENSAL" ? "Plano Mensal (4 sessões)" : "Sessão Avulsa";
  const remainingHtml =
    app.planType === "MENSAL" && app.subscription
      ? `<tr><td style="padding:10px 0;color:#6E5860;border-bottom:1px solid #F2DFE5;">Créditos restantes</td><td style="padding:10px 0;color:#1F171A;font-weight:600;border-bottom:1px solid #F2DFE5;">${app.subscription.sessionsRemaining} de ${app.subscription.sessionsPerCycle} sessões</td></tr>`
      : "";
  const noteHtml = app.patientNote
    ? `<div style="margin-top:20px;padding:14px 16px;background:#F9EEF1;border-radius:10px;color:#4F3B42;font-size:14px;line-height:1.5;"><strong>Observação enviada:</strong><br/>${escapeHtml(app.patientNote)}</div>`
    : "";

  return `
    <div style="font-family:'Helvetica Neue',Arial,sans-serif;background:#FFFBFC;padding:32px 16px;color:#1F171A;">
      <div style="max-width:580px;margin:0 auto;background:#FFFFFF;border:1px solid #EBD3DA;border-radius:18px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#F9EEF1 0%,#F2DFE5 100%);padding:28px 32px;border-bottom:1px solid #EBD3DA;">
          <p style="margin:0 0 6px;font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#9E4B64;">Ψ ${escapeHtml(siteConfig.name)} • Psicologia Online</p>
          <h1 style="margin:0;font-size:24px;font-weight:600;color:#1F171A;">Novo Agendamento Recebido</h1>
          <p style="margin:6px 0 0;font-size:13px;color:#6E5860;">Protocolo ${escapeHtml(app.protocol)}</p>
        </div>
        <div style="padding:28px 32px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr><td style="padding:10px 0;color:#6E5860;border-bottom:1px solid #F2DFE5;">Paciente</td><td style="padding:10px 0;color:#1F171A;font-weight:600;border-bottom:1px solid #F2DFE5;">${escapeHtml(app.patient.fullName)}</td></tr>
            <tr><td style="padding:10px 0;color:#6E5860;border-bottom:1px solid #F2DFE5;">E-mail</td><td style="padding:10px 0;color:#1F171A;border-bottom:1px solid #F2DFE5;">${escapeHtml(app.patient.email)}</td></tr>
            <tr><td style="padding:10px 0;color:#6E5860;border-bottom:1px solid #F2DFE5;">WhatsApp</td><td style="padding:10px 0;color:#1F171A;border-bottom:1px solid #F2DFE5;">${escapeHtml(formatPhoneBR(app.patient.phone))}</td></tr>
            <tr><td style="padding:10px 0;color:#6E5860;border-bottom:1px solid #F2DFE5;">Data</td><td style="padding:10px 0;color:#1F171A;font-weight:600;border-bottom:1px solid #F2DFE5;">${escapeHtml(formatDateBR(app.date))}</td></tr>
            <tr><td style="padding:10px 0;color:#6E5860;border-bottom:1px solid #F2DFE5;">Horário</td><td style="padding:10px 0;color:#1F171A;font-weight:600;border-bottom:1px solid #F2DFE5;">${escapeHtml(app.time)} (Brasília)</td></tr>
            <tr><td style="padding:10px 0;color:#6E5860;border-bottom:1px solid #F2DFE5;">Modalidade</td><td style="padding:10px 0;color:#1F171A;border-bottom:1px solid #F2DFE5;">${escapeHtml(app.modality)} • ${app.durationMin} min</td></tr>
            <tr><td style="padding:10px 0;color:#6E5860;border-bottom:1px solid #F2DFE5;">Tipo</td><td style="padding:10px 0;color:#9E4B64;font-weight:600;border-bottom:1px solid #F2DFE5;">${escapeHtml(planLabel)}</td></tr>
            ${remainingHtml}
          </table>
          ${noteHtml}
          <p style="margin:24px 0 0;font-size:13px;color:#6E5860;">Acesse o <strong>Painel da Psicóloga (/painel)</strong> para confirmar o horário e inserir o link da sala de videochamada.</p>
        </div>
      </div>
    </div>
  `;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function sendEmailWithRetry(
  app: EnrichedAppointment,
  existingLogId?: string
): Promise<NotificationLogRecord> {
  const recipient = process.env.EMAIL_TO_THERAPIST || siteConfig.email;
  const from =
    process.env.EMAIL_FROM || "Thalita Nery Agendamentos <onboarding@resend.dev>";
  const apiKey = process.env.RESEND_API_KEY;
  const subject = `[Agendamento ${app.protocol}] ${app.patient.fullName} — ${formatDateBR(app.date)} às ${app.time}`;

  if (!apiKey) {
    const data = {
      status: "SKIPPED" as const,
      attempts: 1,
      lastError: "RESEND_API_KEY não configurada. Configure em .env.local para envio real.",
      provider: "resend",
      sentAt: null,
    };
    if (existingLogId) {
      return (await updateNotificationLog(existingLogId, data))!;
    }
    return recordNotificationLog({
      appointmentId: app.id,
      channel: "EMAIL",
      recipient,
      payloadJson: JSON.stringify({ subject, to: recipient }),
      ...data,
    });
  }

  const resend = new Resend(apiKey);
  let lastError = "";
  let attempts = 0;

  while (attempts < MAX_RETRIES) {
    attempts++;
    try {
      const result = await resend.emails.send({
        from,
        to: [recipient],
        replyTo: app.patient.email,
        subject,
        html: buildEmailHtml(app),
        text: buildBookingSummaryText(app),
      });

      if (result.error) {
        throw new Error(result.error.message || "Falha reportada pelo Resend.");
      }

      const okData = {
        status: "SENT" as const,
        attempts,
        lastError: null,
        provider: "resend",
        sentAt: new Date().toISOString(),
      };
      if (existingLogId) {
        return (await updateNotificationLog(existingLogId, okData))!;
      }
      return recordNotificationLog({
        appointmentId: app.id,
        channel: "EMAIL",
        recipient,
        payloadJson: JSON.stringify({ subject, id: result.data?.id }),
        ...okData,
      });
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Erro desconhecido no envio de e-mail.";
      if (attempts < MAX_RETRIES) {
        await sleep(300 * Math.pow(2, attempts - 1));
      }
    }
  }

  const failData = {
    status: "FAILED" as const,
    attempts,
    lastError,
    provider: "resend",
    sentAt: null,
  };
  if (existingLogId) {
    return (await updateNotificationLog(existingLogId, failData))!;
  }
  return recordNotificationLog({
    appointmentId: app.id,
    channel: "EMAIL",
    recipient,
    payloadJson: JSON.stringify({ subject }),
    ...failData,
  });
}

async function sendWhatsAppWithRetry(
  app: EnrichedAppointment,
  existingLogId?: string
): Promise<NotificationLogRecord> {
  const provider = (process.env.WHATSAPP_PROVIDER || "disabled").toLowerCase();
  const recipient = normalizePhoneDigits(
    process.env.WHATSAPP_TO_NUMBER || siteConfig.whatsappDigits
  );
  const message = buildBookingSummaryText(app);

  if (provider === "disabled") {
    const data = {
      status: "SKIPPED" as const,
      attempts: 1,
      lastError:
        "WHATSAPP_PROVIDER=disabled. Defina 'webhook' ou 'meta_cloud' em .env.local para disparo automático.",
      provider,
      sentAt: null,
    };
    if (existingLogId) {
      return (await updateNotificationLog(existingLogId, data))!;
    }
    return recordNotificationLog({
      appointmentId: app.id,
      channel: "WHATSAPP",
      recipient,
      payloadJson: JSON.stringify({ to: recipient, message }),
      ...data,
    });
  }

  let attempts = 0;
  let lastError = "";

  while (attempts < MAX_RETRIES) {
    attempts++;
    try {
      if (provider === "webhook") {
        const url = process.env.WHATSAPP_WEBHOOK_URL;
        if (!url) throw new Error("WHATSAPP_WEBHOOK_URL não definida.");

        const headers: Record<string, string> = {
          "Content-Type": "application/json",
        };
        if (process.env.WHATSAPP_WEBHOOK_TOKEN) {
          headers.Authorization = `Bearer ${process.env.WHATSAPP_WEBHOOK_TOKEN}`;
        }

        const res = await fetch(url, {
          method: "POST",
          headers,
          body: JSON.stringify({
            to: recipient,
            message,
            protocol: app.protocol,
            appointment: {
              date: app.date,
              time: app.time,
              planType: app.planType,
              modality: app.modality,
              patientName: app.patient.fullName,
              patientPhone: normalizePhoneDigits(app.patient.phone),
              patientEmail: app.patient.email,
            },
          }),
          signal: AbortSignal.timeout(8000),
        });

        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(`Webhook retornou HTTP ${res.status}: ${text.slice(0, 180)}`);
        }
      } else if (provider === "meta_cloud") {
        const phoneNumberId = process.env.WHATSAPP_META_PHONE_NUMBER_ID;
        const accessToken = process.env.WHATSAPP_META_ACCESS_TOKEN;
        const version = process.env.WHATSAPP_META_API_VERSION || "v21.0";
        const templateName = process.env.WHATSAPP_META_TEMPLATE_NAME;

        if (!phoneNumberId || !accessToken) {
          throw new Error(
            "Credenciais WHATSAPP_META_PHONE_NUMBER_ID ou WHATSAPP_META_ACCESS_TOKEN ausentes."
          );
        }

        const endpoint = `https://graph.facebook.com/${version}/${phoneNumberId}/messages`;
        const body = templateName
          ? {
              messaging_product: "whatsapp",
              to: recipient,
              type: "template",
              template: {
                name: templateName,
                language: { code: "pt_BR" },
                components: [
                  {
                    type: "body",
                    parameters: [
                      { type: "text", text: app.patient.fullName },
                      { type: "text", text: formatDateBR(app.date) },
                      { type: "text", text: app.time },
                      {
                        type: "text",
                        text: app.planType === "MENSAL" ? "Plano Mensal" : "Sessão Avulsa",
                      },
                    ],
                  },
                ],
              },
            }
          : {
              messaging_product: "whatsapp",
              to: recipient,
              type: "text",
              text: { preview_url: false, body: message },
            };

        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(8000),
        });

        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(`Meta Cloud API HTTP ${res.status}: ${text.slice(0, 180)}`);
        }
      } else {
        throw new Error(`WHATSAPP_PROVIDER desconhecido: ${provider}`);
      }

      const okData = {
        status: "SENT" as const,
        attempts,
        lastError: null,
        provider,
        sentAt: new Date().toISOString(),
      };
      if (existingLogId) {
        return (await updateNotificationLog(existingLogId, okData))!;
      }
      return recordNotificationLog({
        appointmentId: app.id,
        channel: "WHATSAPP",
        recipient,
        payloadJson: JSON.stringify({ to: recipient, message }),
        ...okData,
      });
    } catch (err) {
      lastError =
        err instanceof Error ? err.message : "Erro desconhecido no envio WhatsApp.";
      if (attempts < MAX_RETRIES) {
        await sleep(350 * Math.pow(2, attempts - 1));
      }
    }
  }

  const failData = {
    status: "FAILED" as const,
    attempts,
    lastError,
    provider,
    sentAt: null,
  };
  if (existingLogId) {
    return (await updateNotificationLog(existingLogId, failData))!;
  }
  return recordNotificationLog({
    appointmentId: app.id,
    channel: "WHATSAPP",
    recipient,
    payloadJson: JSON.stringify({ to: recipient, message }),
    ...failData,
  });
}

export async function dispatchBookingNotifications(app: EnrichedAppointment): Promise<{
  email: NotificationLogRecord;
  whatsapp: NotificationLogRecord;
  whatsappPreviewMessage: string;
}> {
  const [email, whatsapp] = await Promise.all([
    sendEmailWithRetry(app),
    sendWhatsAppWithRetry(app),
  ]);

  return {
    email,
    whatsapp,
    whatsappPreviewMessage: buildBookingSummaryText(app),
  };
}

export async function retryNotification(
  channel: "EMAIL" | "WHATSAPP",
  app: EnrichedAppointment,
  logId: string
): Promise<NotificationLogRecord> {
  if (channel === "EMAIL") {
    return sendEmailWithRetry(app, logId);
  }
  return sendWhatsAppWithRetry(app, logId);
}
