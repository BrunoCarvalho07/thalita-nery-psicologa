import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { siteConfig } from "@/config/site";
import { hashPassword } from "@/lib/auth";
import { isPrismaEnabled, prisma } from "@/lib/prisma";
import { generateProtocol, getTodaySaoPaulo } from "@/lib/utils";
import type {
  AppointmentRecord,
  AppointmentStatus,
  AvailabilityRuleRecord,
  BlockedDateRecord,
  DashboardOverview,
  EnrichedAppointment,
  EnrichedSubscription,
  NotificationChannel,
  NotificationLogRecord,
  NotificationStatus,
  PatientRecord,
  PlanType,
  SubscriptionRecord,
  SubscriptionStatus,
  UserRecord,
} from "@/lib/types";

// ==============================================================================
// Repositório Dual-Mode
// - Produção: PostgreSQL via Prisma (USE_PRISMA=true + DATABASE_URL)
// - Desenvolvimento / preview instantâneo: JSON atômico em .data/thalita-nery-db.json
// ==============================================================================

interface LocalDbSchema {
  users: UserRecord[];
  patients: PatientRecord[];
  subscriptions: SubscriptionRecord[];
  availabilityRules: AvailabilityRuleRecord[];
  blockedDates: BlockedDateRecord[];
  appointments: AppointmentRecord[];
  notificationLogs: NotificationLogRecord[];
}

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "thalita-nery-db.json");

function createInitialLocalDb(): LocalDbSchema {
  const now = new Date().toISOString();
  const adminEmail = process.env.ADMIN_EMAIL || siteConfig.email;
  const adminPasswordHash =
    process.env.ADMIN_PASSWORD_HASH ||
    hashPassword(process.env.ADMIN_PASSWORD || "Thalita@2026");

  const defaultRules: AvailabilityRuleRecord[] = [
    { id: "rule-1a", dayOfWeek: 1, startTime: "09:00", endTime: "12:00", slotMinutes: 50, bufferMinutes: 10, active: true },
    { id: "rule-1b", dayOfWeek: 1, startTime: "14:00", endTime: "19:00", slotMinutes: 50, bufferMinutes: 10, active: true },
    { id: "rule-2a", dayOfWeek: 2, startTime: "09:00", endTime: "12:00", slotMinutes: 50, bufferMinutes: 10, active: true },
    { id: "rule-2b", dayOfWeek: 2, startTime: "14:00", endTime: "19:00", slotMinutes: 50, bufferMinutes: 10, active: true },
    { id: "rule-3a", dayOfWeek: 3, startTime: "09:00", endTime: "12:00", slotMinutes: 50, bufferMinutes: 10, active: true },
    { id: "rule-3b", dayOfWeek: 3, startTime: "14:00", endTime: "19:00", slotMinutes: 50, bufferMinutes: 10, active: true },
    { id: "rule-4a", dayOfWeek: 4, startTime: "09:00", endTime: "12:00", slotMinutes: 50, bufferMinutes: 10, active: true },
    { id: "rule-4b", dayOfWeek: 4, startTime: "14:00", endTime: "19:00", slotMinutes: 50, bufferMinutes: 10, active: true },
    { id: "rule-5a", dayOfWeek: 5, startTime: "09:00", endTime: "12:00", slotMinutes: 50, bufferMinutes: 10, active: true },
    { id: "rule-5b", dayOfWeek: 5, startTime: "14:00", endTime: "17:00", slotMinutes: 50, bufferMinutes: 10, active: true },
  ];

  // Dados demonstrativos discretos para visualização imediata do painel
  const sampleDate = addDays(getTodaySaoPaulo(), 2);
  const samplePatientId = "patient-demo-1";
  const sampleSubId = "sub-demo-1";
  const sampleAppId = "app-demo-1";

  return {
    users: [
      {
        id: "user-admin-thalita",
        name: siteConfig.name,
        email: adminEmail.toLowerCase(),
        passwordHash: adminPasswordHash,
        role: "ADMIN",
        crp: siteConfig.crp,
        createdAt: now,
      },
    ],
    patients: [
      {
        id: samplePatientId,
        fullName: "Camila Ferreira (exemplo)",
        email: "exemplo.paciente@email.com",
        phone: "11999990001",
        notes: "Acompanhamento semanal — horário preferencial às tardes.",
        lgpdAccepted: true,
        lgpdAcceptedAt: now,
        createdAt: now,
      },
    ],
    subscriptions: [
      {
        id: sampleSubId,
        patientId: samplePatientId,
        planName: "Plano Mensal (4 sessões)",
        status: "ACTIVE",
        sessionsPerCycle: 4,
        sessionsRemaining: 3,
        cycleStart: now,
        cycleEnd: addDaysISO(30),
        priceCents: siteConfig.plans.mensal.priceCents,
        externalPaymentId: null,
        createdAt: now,
      },
    ],
    availabilityRules: defaultRules,
    blockedDates: [],
    appointments: [
      {
        id: sampleAppId,
        protocol: "TN-DEMO-1001",
        patientId: samplePatientId,
        subscriptionId: sampleSubId,
        planType: "MENSAL",
        status: "CONFIRMED",
        modality: "Online (videochamada)",
        date: sampleDate,
        time: "15:00",
        durationMin: 50,
        timezone: "America/Sao_Paulo",
        priceCents: siteConfig.plans.mensal.pricePerSessionCents,
        patientNote: "Registro demonstrativo inicial (pode ser editado ou cancelado no painel).",
        videoRoomUrl: "https://meet.google.com/exemplo-sala-thalita",
        lgpdAccepted: true,
        termsAccepted: true,
        consentAt: now,
        createdAt: now,
        updatedAt: now,
      },
    ],
    notificationLogs: [
      {
        id: "notif-demo-1",
        appointmentId: sampleAppId,
        channel: "EMAIL",
        recipient: siteConfig.email,
        status: "SKIPPED",
        attempts: 1,
        lastError: "Registro demonstrativo — configure RESEND_API_KEY para disparos reais.",
        provider: "resend",
        payloadJson: null,
        sentAt: null,
        createdAt: now,
        updatedAt: now,
      },
    ],
  };
}

function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days, 12, 0, 0));
  return dt.toISOString().slice(0, 10);
}

function addDaysISO(days: number): string {
  const dt = new Date();
  dt.setDate(dt.getDate() + days);
  return dt.toISOString();
}

function readLocalDb(): LocalDbSchema {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!existsSync(DB_FILE)) {
    const initial = createInitialLocalDb();
    writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
  try {
    const raw = readFileSync(DB_FILE, "utf8");
    return JSON.parse(raw) as LocalDbSchema;
  } catch {
    const initial = createInitialLocalDb();
    writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
}

function writeLocalDb(db: LocalDbSchema): void {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
  writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");
}

// ---------- Users ----------
export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  const normalized = email.trim().toLowerCase();
  if (isPrismaEnabled() && prisma) {
    const u = await prisma.user.findUnique({ where: { email: normalized } });
    if (!u) return null;
    return {
      id: u.id,
      name: u.name,
      email: u.email,
      passwordHash: u.passwordHash,
      role: u.role,
      crp: u.crp,
      createdAt: u.createdAt.toISOString(),
    };
  }
  const db = readLocalDb();
  return db.users.find((u) => u.email.toLowerCase() === normalized) || null;
}

// ---------- Availability ----------
export async function getAvailabilityRules(): Promise<AvailabilityRuleRecord[]> {
  if (isPrismaEnabled() && prisma) {
    const rows = await prisma.availabilityRule.findMany({
      orderBy: [{ dayOfWeek: "asc" }, { startTime: "asc" }],
    });
    return rows.map((r) => ({
      id: r.id,
      dayOfWeek: r.dayOfWeek,
      startTime: r.startTime,
      endTime: r.endTime,
      slotMinutes: r.slotMinutes,
      bufferMinutes: r.bufferMinutes,
      active: r.active,
    }));
  }
  return readLocalDb().availabilityRules.sort(
    (a, b) => a.dayOfWeek - b.dayOfWeek || a.startTime.localeCompare(b.startTime)
  );
}

export async function replaceAvailabilityRules(
  rules: Omit<AvailabilityRuleRecord, "id">[]
): Promise<AvailabilityRuleRecord[]> {
  if (isPrismaEnabled() && prisma) {
    await prisma.$transaction([
      prisma.availabilityRule.deleteMany(),
      prisma.availabilityRule.createMany({ data: rules }),
    ]);
    return getAvailabilityRules();
  }
  const db = readLocalDb();
  db.availabilityRules = rules.map((r) => ({
    ...r,
    id: `rule-${randomUUID().slice(0, 8)}`,
  }));
  writeLocalDb(db);
  return db.availabilityRules;
}

export async function getBlockedDates(): Promise<BlockedDateRecord[]> {
  if (isPrismaEnabled() && prisma) {
    const rows = await prisma.blockedDate.findMany({ orderBy: { date: "asc" } });
    return rows.map((r) => ({
      id: r.id,
      date: r.date,
      reason: r.reason,
      createdAt: r.createdAt.toISOString(),
    }));
  }
  return readLocalDb().blockedDates.sort((a, b) => a.date.localeCompare(b.date));
}

export async function addBlockedDate(date: string, reason?: string): Promise<BlockedDateRecord> {
  if (isPrismaEnabled() && prisma) {
    const row = await prisma.blockedDate.upsert({
      where: { date },
      update: { reason: reason || "Indisponível" },
      create: { date, reason: reason || "Indisponível" },
    });
    return {
      id: row.id,
      date: row.date,
      reason: row.reason,
      createdAt: row.createdAt.toISOString(),
    };
  }
  const db = readLocalDb();
  const existing = db.blockedDates.find((b) => b.date === date);
  if (existing) {
    existing.reason = reason || "Indisponível";
    writeLocalDb(db);
    return existing;
  }
  const created: BlockedDateRecord = {
    id: `blk-${randomUUID().slice(0, 8)}`,
    date,
    reason: reason || "Indisponível",
    createdAt: new Date().toISOString(),
  };
  db.blockedDates.push(created);
  writeLocalDb(db);
  return created;
}

export async function removeBlockedDate(id: string): Promise<void> {
  if (isPrismaEnabled() && prisma) {
    await prisma.blockedDate.delete({ where: { id } }).catch(() => {});
    return;
  }
  const db = readLocalDb();
  db.blockedDates = db.blockedDates.filter((b) => b.id !== id);
  writeLocalDb(db);
}

// ---------- Appointments ----------
export async function getActiveAppointmentsForDate(date: string): Promise<Pick<AppointmentRecord, "time" | "status">[]> {
  if (isPrismaEnabled() && prisma) {
    const rows = await prisma.appointment.findMany({
      where: { date, status: { not: "CANCELLED" } },
      select: { time: true, status: true },
    });
    return rows;
  }
  return readLocalDb()
    .appointments.filter((a) => a.date === date && a.status !== "CANCELLED")
    .map((a) => ({ time: a.time, status: a.status }));
}

export interface CreateBookingRepoInput {
  planType: PlanType;
  date: string;
  time: string;
  fullName: string;
  email: string;
  phone: string;
  patientNote?: string;
  lgpdAccepted: boolean;
  termsAccepted: boolean;
  useExistingSubscription?: boolean;
}

export async function createBookingRecord(
  input: CreateBookingRepoInput
): Promise<{
  appointment: EnrichedAppointment;
  subscription: SubscriptionRecord | null;
}> {
  const emailNorm = input.email.trim().toLowerCase();
  const phoneClean = input.phone.replace(/\D/g, "");
  const now = new Date().toISOString();
  const priceCents =
    input.planType === "MENSAL"
      ? siteConfig.plans.mensal.priceCents
      : siteConfig.plans.avulsa.priceCents;

  if (isPrismaEnabled() && prisma) {
    return prisma.$transaction(async (tx) => {
      const conflict = await tx.appointment.findFirst({
        where: {
          date: input.date,
          time: input.time,
          status: { not: "CANCELLED" },
        },
      });
      if (conflict) {
        throw new Error("SLOT_UNAVAILABLE");
      }

      const patient = await tx.patient.upsert({
        where: { email: emailNorm },
        update: {
          fullName: input.fullName,
          phone: phoneClean,
          lgpdAccepted: true,
          lgpdAcceptedAt: new Date(),
        },
        create: {
          fullName: input.fullName,
          email: emailNorm,
          phone: phoneClean,
          lgpdAccepted: true,
          lgpdAcceptedAt: new Date(),
        },
      });

      let subscription: SubscriptionRecord | null = null;
      if (input.planType === "MENSAL") {
        const activeSub = await tx.subscription.findFirst({
          where: {
            patientId: patient.id,
            status: "ACTIVE",
            sessionsRemaining: { gt: 0 },
          },
          orderBy: { createdAt: "desc" },
        });

        if (activeSub && input.useExistingSubscription) {
          const updated = await tx.subscription.update({
            where: { id: activeSub.id },
            data: { sessionsRemaining: { decrement: 1 } },
          });
          subscription = mapPrismaSub(updated);
        } else if (!activeSub) {
          const cycleEnd = new Date();
          cycleEnd.setDate(cycleEnd.getDate() + 30);
          const created = await tx.subscription.create({
            data: {
              patientId: patient.id,
              planName: "Plano Mensal (4 sessões)",
              status: "ACTIVE",
              sessionsPerCycle: 4,
              sessionsRemaining: 3, // 1 já reservada neste agendamento
              cycleStart: new Date(),
              cycleEnd,
              priceCents: siteConfig.plans.mensal.priceCents,
            },
          });
          subscription = mapPrismaSub(created);
        } else {
          const updated = await tx.subscription.update({
            where: { id: activeSub.id },
            data: { sessionsRemaining: { decrement: 1 } },
          });
          subscription = mapPrismaSub(updated);
        }
      }

      const app = await tx.appointment.create({
        data: {
          protocol: generateProtocol(),
          patientId: patient.id,
          subscriptionId: subscription?.id ?? null,
          planType: input.planType,
          status: "PENDING",
          modality: "Online (videochamada)",
          date: input.date,
          time: input.time,
          durationMin: siteConfig.sessionDurationMinutes,
          timezone: siteConfig.timezone,
          priceCents: subscription
            ? siteConfig.plans.mensal.pricePerSessionCents
            : priceCents,
          patientNote: input.patientNote || null,
          lgpdAccepted: input.lgpdAccepted,
          termsAccepted: input.termsAccepted,
          consentAt: new Date(),
        },
        include: {
          patient: true,
          subscription: true,
          notifications: true,
        },
      });

      return {
        appointment: {
          id: app.id,
          protocol: app.protocol,
          patientId: app.patientId,
          subscriptionId: app.subscriptionId,
          planType: app.planType,
          status: app.status,
          modality: app.modality,
          date: app.date,
          time: app.time,
          durationMin: app.durationMin,
          timezone: app.timezone,
          priceCents: app.priceCents,
          patientNote: app.patientNote,
          videoRoomUrl: app.videoRoomUrl,
          lgpdAccepted: app.lgpdAccepted,
          termsAccepted: app.termsAccepted,
          consentAt: app.consentAt.toISOString(),
          createdAt: app.createdAt.toISOString(),
          updatedAt: app.updatedAt.toISOString(),
          patient: {
            id: app.patient.id,
            fullName: app.patient.fullName,
            email: app.patient.email,
            phone: app.patient.phone,
          },
          subscription: app.subscription
            ? {
                id: app.subscription.id,
                sessionsRemaining: app.subscription.sessionsRemaining,
                sessionsPerCycle: app.subscription.sessionsPerCycle,
                status: app.subscription.status,
              }
            : null,
          notifications: [],
        },
        subscription,
      };
    });
  }

  // Fallback local JSON
  const db = readLocalDb();
  const conflict = db.appointments.find(
    (a) => a.date === input.date && a.time === input.time && a.status !== "CANCELLED"
  );
  if (conflict) {
    throw new Error("SLOT_UNAVAILABLE");
  }

  let patient = db.patients.find((p) => p.email.toLowerCase() === emailNorm);
  if (patient) {
    patient.fullName = input.fullName;
    patient.phone = phoneClean;
    patient.lgpdAccepted = true;
    patient.lgpdAcceptedAt = now;
  } else {
    patient = {
      id: `pat-${randomUUID().slice(0, 8)}`,
      fullName: input.fullName,
      email: emailNorm,
      phone: phoneClean,
      notes: null,
      lgpdAccepted: true,
      lgpdAcceptedAt: now,
      createdAt: now,
    };
    db.patients.push(patient);
  }

  let subscription: SubscriptionRecord | null = null;
  if (input.planType === "MENSAL") {
    const activeSub = db.subscriptions.find(
      (s) => s.patientId === patient!.id && s.status === "ACTIVE" && s.sessionsRemaining > 0
    );
    if (activeSub) {
      activeSub.sessionsRemaining = Math.max(0, activeSub.sessionsRemaining - 1);
      subscription = activeSub;
    } else {
      subscription = {
        id: `sub-${randomUUID().slice(0, 8)}`,
        patientId: patient.id,
        planName: "Plano Mensal (4 sessões)",
        status: "ACTIVE",
        sessionsPerCycle: 4,
        sessionsRemaining: 3,
        cycleStart: now,
        cycleEnd: addDaysISO(30),
        priceCents: siteConfig.plans.mensal.priceCents,
        externalPaymentId: null,
        createdAt: now,
      };
      db.subscriptions.push(subscription);
    }
  }

  const appointment: AppointmentRecord = {
    id: `app-${randomUUID().slice(0, 8)}`,
    protocol: generateProtocol(),
    patientId: patient.id,
    subscriptionId: subscription?.id ?? null,
    planType: input.planType,
    status: "PENDING",
    modality: "Online (videochamada)",
    date: input.date,
    time: input.time,
    durationMin: siteConfig.sessionDurationMinutes,
    timezone: siteConfig.timezone,
    priceCents: subscription ? siteConfig.plans.mensal.pricePerSessionCents : priceCents,
    patientNote: input.patientNote || null,
    videoRoomUrl: null,
    lgpdAccepted: input.lgpdAccepted,
    termsAccepted: input.termsAccepted,
    consentAt: now,
    createdAt: now,
    updatedAt: now,
  };

  db.appointments.push(appointment);
  writeLocalDb(db);

  return {
    appointment: {
      ...appointment,
      patient: {
        id: patient.id,
        fullName: patient.fullName,
        email: patient.email,
        phone: patient.phone,
      },
      subscription: subscription
        ? {
            id: subscription.id,
            sessionsRemaining: subscription.sessionsRemaining,
            sessionsPerCycle: subscription.sessionsPerCycle,
            status: subscription.status,
          }
        : null,
      notifications: [],
    },
    subscription,
  };
}

export async function updateAppointmentById(
  id: string,
  patch: {
    status?: AppointmentStatus;
    videoRoomUrl?: string;
    date?: string;
    time?: string;
  }
): Promise<AppointmentRecord | null> {
  if (isPrismaEnabled() && prisma) {
    const updated = await prisma.appointment.update({
      where: { id },
      data: {
        ...(patch.status !== undefined ? { status: patch.status } : {}),
        ...(patch.videoRoomUrl !== undefined
          ? { videoRoomUrl: patch.videoRoomUrl || null }
          : {}),
        ...(patch.date !== undefined ? { date: patch.date } : {}),
        ...(patch.time !== undefined ? { time: patch.time } : {}),
      },
    });
    return {
      ...updated,
      consentAt: updated.consentAt.toISOString(),
      createdAt: updated.createdAt.toISOString(),
      updatedAt: updated.updatedAt.toISOString(),
    };
  }
  const db = readLocalDb();
  const app = db.appointments.find((a) => a.id === id);
  if (!app) return null;
  if (patch.status !== undefined) app.status = patch.status;
  if (patch.videoRoomUrl !== undefined) app.videoRoomUrl = patch.videoRoomUrl || null;
  if (patch.date !== undefined) app.date = patch.date;
  if (patch.time !== undefined) app.time = patch.time;
  app.updatedAt = new Date().toISOString();
  writeLocalDb(db);
  return app;
}

export async function getEnrichedAppointmentById(
  id: string
): Promise<EnrichedAppointment | null> {
  const overview = await getDashboardOverview();
  return overview.appointments.find((a) => a.id === id) || null;
}

// ---------- Subscriptions ----------
export async function createSubscriptionRecord(input: {
  patientId: string;
  planName: string;
  sessionsPerCycle: number;
  priceCents: number;
}): Promise<SubscriptionRecord> {
  const now = new Date();
  const cycleEnd = new Date(now);
  cycleEnd.setDate(cycleEnd.getDate() + 30);

  if (isPrismaEnabled() && prisma) {
    const row = await prisma.subscription.create({
      data: {
        patientId: input.patientId,
        planName: input.planName,
        status: "ACTIVE",
        sessionsPerCycle: input.sessionsPerCycle,
        sessionsRemaining: input.sessionsPerCycle,
        cycleStart: now,
        cycleEnd,
        priceCents: input.priceCents,
      },
    });
    return mapPrismaSub(row);
  }
  const db = readLocalDb();
  const created: SubscriptionRecord = {
    id: `sub-${randomUUID().slice(0, 8)}`,
    patientId: input.patientId,
    planName: input.planName,
    status: "ACTIVE",
    sessionsPerCycle: input.sessionsPerCycle,
    sessionsRemaining: input.sessionsPerCycle,
    cycleStart: now.toISOString(),
    cycleEnd: cycleEnd.toISOString(),
    priceCents: input.priceCents,
    externalPaymentId: null,
    createdAt: now.toISOString(),
  };
  db.subscriptions.push(created);
  writeLocalDb(db);
  return created;
}

export async function updateSubscriptionAction(
  id: string,
  action: "CONSUME_ONE" | "RESTORE_ONE" | "RESET_CYCLE" | "SET_STATUS",
  status?: SubscriptionStatus
): Promise<SubscriptionRecord | null> {
  if (isPrismaEnabled() && prisma) {
    const current = await prisma.subscription.findUnique({ where: { id } });
    if (!current) return null;
    if (action === "CONSUME_ONE") {
      const updated = await prisma.subscription.update({
        where: { id },
        data: { sessionsRemaining: Math.max(0, current.sessionsRemaining - 1) },
      });
      return mapPrismaSub(updated);
    }
    if (action === "RESTORE_ONE") {
      const updated = await prisma.subscription.update({
        where: { id },
        data: {
          sessionsRemaining: Math.min(current.sessionsPerCycle, current.sessionsRemaining + 1),
        },
      });
      return mapPrismaSub(updated);
    }
    if (action === "RESET_CYCLE") {
      const now = new Date();
      const nextEnd = new Date(now);
      nextEnd.setDate(nextEnd.getDate() + 30);
      const updated = await prisma.subscription.update({
        where: { id },
        data: {
          sessionsRemaining: current.sessionsPerCycle,
          cycleStart: now,
          cycleEnd: nextEnd,
          status: "ACTIVE",
        },
      });
      return mapPrismaSub(updated);
    }
    if (action === "SET_STATUS" && status) {
      const updated = await prisma.subscription.update({
        where: { id },
        data: { status },
      });
      return mapPrismaSub(updated);
    }
    return mapPrismaSub(current);
  }

  const db = readLocalDb();
  const sub = db.subscriptions.find((s) => s.id === id);
  if (!sub) return null;
  if (action === "CONSUME_ONE") {
    sub.sessionsRemaining = Math.max(0, sub.sessionsRemaining - 1);
  } else if (action === "RESTORE_ONE") {
    sub.sessionsRemaining = Math.min(sub.sessionsPerCycle, sub.sessionsRemaining + 1);
  } else if (action === "RESET_CYCLE") {
    sub.sessionsRemaining = sub.sessionsPerCycle;
    sub.cycleStart = new Date().toISOString();
    sub.cycleEnd = addDaysISO(30);
    sub.status = "ACTIVE";
  } else if (action === "SET_STATUS" && status) {
    sub.status = status;
  }
  writeLocalDb(db);
  return sub;
}

// ---------- Notification Logs ----------
export async function recordNotificationLog(input: {
  appointmentId: string;
  channel: NotificationChannel;
  recipient: string;
  status: NotificationStatus;
  attempts: number;
  lastError?: string | null;
  provider?: string | null;
  payloadJson?: string | null;
  sentAt?: string | null;
}): Promise<NotificationLogRecord> {
  const now = new Date().toISOString();
  if (isPrismaEnabled() && prisma) {
    const row = await prisma.notificationLog.create({
      data: {
        appointmentId: input.appointmentId,
        channel: input.channel,
        recipient: input.recipient,
        status: input.status,
        attempts: input.attempts,
        lastError: input.lastError ?? null,
        provider: input.provider ?? null,
        payloadJson: input.payloadJson ?? null,
        sentAt: input.sentAt ? new Date(input.sentAt) : null,
      },
    });
    return {
      ...row,
      sentAt: row.sentAt ? row.sentAt.toISOString() : null,
      createdAt: row.createdAt.toISOString(),
      updatedAt: row.updatedAt.toISOString(),
    };
  }
  const db = readLocalDb();
  const created: NotificationLogRecord = {
    id: `notif-${randomUUID().slice(0, 8)}`,
    appointmentId: input.appointmentId,
    channel: input.channel,
    recipient: input.recipient,
    status: input.status,
    attempts: input.attempts,
    lastError: input.lastError ?? null,
    provider: input.provider ?? null,
    payloadJson: input.payloadJson ?? null,
    sentAt: input.sentAt ?? null,
    createdAt: now,
    updatedAt: now,
  };
  db.notificationLogs.unshift(created);
  writeLocalDb(db);
  return created;
}

export async function getNotificationLogById(
  id: string
): Promise<NotificationLogRecord | null> {
  if (isPrismaEnabled() && prisma) {
    const row = await prisma.notificationLog.findUnique({ where: { id } });
    if (!row) return null;
    return {
      ...row,
      sentAt: row.sentAt ? row.sentAt.toISOString() : null,
      createdAt: row.createdAt.toISOString(),
      updatedAt: row.updatedAt.toISOString(),
    };
  }
  return readLocalDb().notificationLogs.find((n) => n.id === id) || null;
}

export async function updateNotificationLog(
  id: string,
  patch: Partial<
    Pick<
      NotificationLogRecord,
      "status" | "attempts" | "lastError" | "provider" | "sentAt"
    >
  >
): Promise<NotificationLogRecord | null> {
  if (isPrismaEnabled() && prisma) {
    const row = await prisma.notificationLog.update({
      where: { id },
      data: {
        ...(patch.status ? { status: patch.status } : {}),
        ...(patch.attempts !== undefined ? { attempts: patch.attempts } : {}),
        ...(patch.lastError !== undefined ? { lastError: patch.lastError } : {}),
        ...(patch.provider !== undefined ? { provider: patch.provider } : {}),
        ...(patch.sentAt !== undefined
          ? { sentAt: patch.sentAt ? new Date(patch.sentAt) : null }
          : {}),
      },
    });
    return {
      ...row,
      sentAt: row.sentAt ? row.sentAt.toISOString() : null,
      createdAt: row.createdAt.toISOString(),
      updatedAt: row.updatedAt.toISOString(),
    };
  }
  const db = readLocalDb();
  const log = db.notificationLogs.find((n) => n.id === id);
  if (!log) return null;
  Object.assign(log, patch, { updatedAt: new Date().toISOString() });
  writeLocalDb(db);
  return log;
}

// ---------- Dashboard Overview ----------
export async function getDashboardOverview(): Promise<DashboardOverview> {
  if (isPrismaEnabled() && prisma) {
    const [appointments, subscriptions, patients, rules, blockedDates, notifications] =
      await Promise.all([
        prisma.appointment.findMany({
          include: { patient: true, subscription: true, notifications: true },
          orderBy: [{ date: "desc" }, { time: "desc" }],
        }),
        prisma.subscription.findMany({
          include: { patient: true },
          orderBy: { createdAt: "desc" },
        }),
        prisma.patient.findMany({ orderBy: { createdAt: "desc" } }),
        prisma.availabilityRule.findMany({
          orderBy: [{ dayOfWeek: "asc" }, { startTime: "asc" }],
        }),
        prisma.blockedDate.findMany({ orderBy: { date: "asc" } }),
        prisma.notificationLog.findMany({
          orderBy: { createdAt: "desc" },
          take: 80,
        }),
      ]);

    const mappedApps: EnrichedAppointment[] = appointments.map((a) => ({
      id: a.id,
      protocol: a.protocol,
      patientId: a.patientId,
      subscriptionId: a.subscriptionId,
      planType: a.planType,
      status: a.status,
      modality: a.modality,
      date: a.date,
      time: a.time,
      durationMin: a.durationMin,
      timezone: a.timezone,
      priceCents: a.priceCents,
      patientNote: a.patientNote,
      videoRoomUrl: a.videoRoomUrl,
      lgpdAccepted: a.lgpdAccepted,
      termsAccepted: a.termsAccepted,
      consentAt: a.consentAt.toISOString(),
      createdAt: a.createdAt.toISOString(),
      updatedAt: a.updatedAt.toISOString(),
      patient: {
        id: a.patient.id,
        fullName: a.patient.fullName,
        email: a.patient.email,
        phone: a.patient.phone,
      },
      subscription: a.subscription
        ? {
            id: a.subscription.id,
            sessionsRemaining: a.subscription.sessionsRemaining,
            sessionsPerCycle: a.subscription.sessionsPerCycle,
            status: a.subscription.status,
          }
        : null,
      notifications: a.notifications.map((n) => ({
        ...n,
        sentAt: n.sentAt ? n.sentAt.toISOString() : null,
        createdAt: n.createdAt.toISOString(),
        updatedAt: n.updatedAt.toISOString(),
      })),
    }));

    const mappedSubs: EnrichedSubscription[] = subscriptions.map((s) => ({
      ...mapPrismaSub(s),
      patient: {
        id: s.patient.id,
        fullName: s.patient.fullName,
        email: s.patient.email,
        phone: s.patient.phone,
      },
    }));

    const mappedNotifications: NotificationLogRecord[] = notifications.map((n) => ({
      ...n,
      sentAt: n.sentAt ? n.sentAt.toISOString() : null,
      createdAt: n.createdAt.toISOString(),
      updatedAt: n.updatedAt.toISOString(),
    }));

    return {
      stats: {
        confirmedCount: mappedApps.filter((a) => a.status === "CONFIRMED").length,
        pendingCount: mappedApps.filter((a) => a.status === "PENDING").length,
        activeSubscribersCount: mappedSubs.filter((s) => s.status === "ACTIVE").length,
        failedNotificationsCount: mappedNotifications.filter((n) => n.status === "FAILED")
          .length,
      },
      appointments: mappedApps,
      subscriptions: mappedSubs,
      patients: patients.map((p) => ({
        ...p,
        lgpdAcceptedAt: p.lgpdAcceptedAt.toISOString(),
        createdAt: p.createdAt.toISOString(),
      })),
      rules,
      blockedDates: blockedDates.map((b) => ({
        ...b,
        createdAt: b.createdAt.toISOString(),
      })),
      notifications: mappedNotifications,
      storageMode: "prisma",
    };
  }

  const db = readLocalDb();
  const patientMap = new Map(db.patients.map((p) => [p.id, p]));
  const subMap = new Map(db.subscriptions.map((s) => [s.id, s]));

  const appointments: EnrichedAppointment[] = [...db.appointments]
    .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`))
    .map((a) => {
      const p = patientMap.get(a.patientId);
      const s = a.subscriptionId ? subMap.get(a.subscriptionId) : undefined;
      return {
        ...a,
        patient: p
          ? { id: p.id, fullName: p.fullName, email: p.email, phone: p.phone }
          : { id: a.patientId, fullName: "Paciente", email: "-", phone: "-" },
        subscription: s
          ? {
              id: s.id,
              sessionsRemaining: s.sessionsRemaining,
              sessionsPerCycle: s.sessionsPerCycle,
              status: s.status,
            }
          : null,
        notifications: db.notificationLogs.filter((n) => n.appointmentId === a.id),
      };
    });

  const subscriptions: EnrichedSubscription[] = [...db.subscriptions]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((s) => {
      const p = patientMap.get(s.patientId);
      return {
        ...s,
        patient: p
          ? { id: p.id, fullName: p.fullName, email: p.email, phone: p.phone }
          : { id: s.patientId, fullName: "Paciente", email: "-", phone: "-" },
      };
    });

  const notifications = [...db.notificationLogs]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 80);

  return {
    stats: {
      confirmedCount: appointments.filter((a) => a.status === "CONFIRMED").length,
      pendingCount: appointments.filter((a) => a.status === "PENDING").length,
      activeSubscribersCount: subscriptions.filter((s) => s.status === "ACTIVE").length,
      failedNotificationsCount: notifications.filter((n) => n.status === "FAILED").length,
    },
    appointments,
    subscriptions,
    patients: [...db.patients].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    rules: [...db.availabilityRules].sort(
      (a, b) => a.dayOfWeek - b.dayOfWeek || a.startTime.localeCompare(b.startTime)
    ),
    blockedDates: [...db.blockedDates].sort((a, b) => a.date.localeCompare(b.date)),
    notifications,
    storageMode: "local-json",
  };
}

function mapPrismaSub(s: {
  id: string;
  patientId: string;
  planName: string;
  status: SubscriptionStatus;
  sessionsPerCycle: number;
  sessionsRemaining: number;
  cycleStart: Date;
  cycleEnd: Date;
  priceCents: number;
  externalPaymentId: string | null;
  createdAt: Date;
}): SubscriptionRecord {
  return {
    id: s.id,
    patientId: s.patientId,
    planName: s.planName,
    status: s.status,
    sessionsPerCycle: s.sessionsPerCycle,
    sessionsRemaining: s.sessionsRemaining,
    cycleStart: s.cycleStart.toISOString(),
    cycleEnd: s.cycleEnd.toISOString(),
    priceCents: s.priceCents,
    externalPaymentId: s.externalPaymentId,
    createdAt: s.createdAt.toISOString(),
  };
}
