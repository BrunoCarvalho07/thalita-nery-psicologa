import { z } from "zod";

export const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
export const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

export const createBookingSchema = z.object({
  planType: z.enum(["AVULSA", "MENSAL"]),
  date: z.string().regex(dateRegex, "Selecione uma data válida (AAAA-MM-DD)."),
  time: z.string().regex(timeRegex, "Selecione um horário válido (HH:mm)."),
  fullName: z
    .string()
    .trim()
    .min(3, "Informe seu nome completo.")
    .max(120, "Nome muito longo."),
  email: z
    .string()
    .trim()
    .email("Informe um e-mail válido.")
    .max(160),
  phone: z
    .string()
    .trim()
    .refine(
      (v) => v.replace(/\D/g, "").length >= 10 && v.replace(/\D/g, "").length <= 13,
      "Informe um WhatsApp/telefone válido com DDD."
    ),
  patientNote: z
    .string()
    .trim()
    .max(600, "Mensagem deve ter até 600 caracteres.")
    .optional()
    .default(""),
  lgpdAccepted: z.literal(true, {
    errorMap: () => ({
      message: "É necessário concordar com a Política de Privacidade (LGPD).",
    }),
  }),
  termsAccepted: z.literal(true, {
    errorMap: () => ({
      message: "É necessário concordar com os Termos de Atendimento e Política de Reagendamento.",
    }),
  }),
  useExistingSubscription: z.boolean().optional().default(false),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("E-mail inválido."),
  password: z.string().min(6, "Senha inválida."),
});

export const updateAppointmentSchema = z.object({
  status: z
    .enum(["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED", "RESCHEDULED"])
    .optional(),
  videoRoomUrl: z
    .string()
    .trim()
    .url("Informe uma URL válida para a sala de vídeo (ex.: https://meet.google.com/...).")
    .or(z.literal(""))
    .optional(),
  date: z.string().regex(dateRegex).optional(),
  time: z.string().regex(timeRegex).optional(),
});

export const availabilityRuleSchema = z.object({
  id: z.string().optional(),
  dayOfWeek: z.number().int().min(0).max(6),
  startTime: z.string().regex(timeRegex),
  endTime: z.string().regex(timeRegex),
  slotMinutes: z.number().int().min(30).max(120).default(50),
  bufferMinutes: z.number().int().min(0).max(60).default(10),
  active: z.boolean().default(true),
});

export const updateAvailabilityRulesSchema = z.object({
  rules: z.array(availabilityRuleSchema).min(1),
});

export const blockedDateSchema = z.object({
  date: z.string().regex(dateRegex, "Data inválida."),
  reason: z.string().trim().max(160).optional().default("Indisponível"),
});

export const createSubscriptionSchema = z.object({
  patientId: z.string().min(1),
  sessionsPerCycle: z.number().int().min(1).max(12).default(4),
  priceCents: z.number().int().min(0).default(68000),
  planName: z.string().trim().min(3).max(80).default("Plano Mensal (4 sessões)"),
});

export const patchSubscriptionSchema = z.object({
  id: z.string().min(1),
  action: z.enum(["CONSUME_ONE", "RESTORE_ONE", "RESET_CYCLE", "SET_STATUS"]),
  status: z.enum(["ACTIVE", "PAUSED", "CANCELLED", "EXPIRED"]).optional(),
});
