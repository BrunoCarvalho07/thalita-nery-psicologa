export type PlanType = "AVULSA" | "MENSAL";

export type AppointmentStatus =
  | "PENDING"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "RESCHEDULED";

export type SubscriptionStatus = "ACTIVE" | "PAUSED" | "CANCELLED" | "EXPIRED";

export type NotificationChannel = "EMAIL" | "WHATSAPP";
export type NotificationStatus = "PENDING" | "SENT" | "FAILED" | "SKIPPED";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "ADMIN" | "THERAPIST";
  crp: string | null;
  createdAt: string;
}

export interface PatientRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  notes: string | null;
  lgpdAccepted: boolean;
  lgpdAcceptedAt: string;
  createdAt: string;
}

export interface SubscriptionRecord {
  id: string;
  patientId: string;
  planName: string;
  status: SubscriptionStatus;
  sessionsPerCycle: number;
  sessionsRemaining: number;
  cycleStart: string;
  cycleEnd: string;
  priceCents: number;
  externalPaymentId: string | null;
  createdAt: string;
}

export interface AvailabilityRuleRecord {
  id: string;
  dayOfWeek: number; // 0-6
  startTime: string; // "HH:mm"
  endTime: string;   // "HH:mm"
  slotMinutes: number;
  bufferMinutes: number;
  active: boolean;
}

export interface BlockedDateRecord {
  id: string;
  date: string; // "YYYY-MM-DD"
  reason: string | null;
  createdAt: string;
}

export interface AppointmentRecord {
  id: string;
  protocol: string;
  patientId: string;
  subscriptionId: string | null;
  planType: PlanType;
  status: AppointmentStatus;
  modality: string;
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:mm"
  durationMin: number;
  timezone: string;
  priceCents: number;
  patientNote: string | null;
  videoRoomUrl: string | null;
  lgpdAccepted: boolean;
  termsAccepted: boolean;
  consentAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationLogRecord {
  id: string;
  appointmentId: string;
  channel: NotificationChannel;
  recipient: string;
  status: NotificationStatus;
  attempts: number;
  lastError: string | null;
  provider: string | null;
  payloadJson: string | null;
  sentAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface EnrichedAppointment extends AppointmentRecord {
  patient: Pick<PatientRecord, "id" | "fullName" | "email" | "phone">;
  subscription: Pick<SubscriptionRecord, "id" | "sessionsRemaining" | "sessionsPerCycle" | "status"> | null;
  notifications: NotificationLogRecord[];
}

export interface EnrichedSubscription extends SubscriptionRecord {
  patient: Pick<PatientRecord, "id" | "fullName" | "email" | "phone">;
}

export interface TimeSlot {
  time: string;
  available: boolean;
  reason?: string;
}

export interface DashboardOverview {
  stats: {
    confirmedCount: number;
    pendingCount: number;
    activeSubscribersCount: number;
    failedNotificationsCount: number;
  };
  appointments: EnrichedAppointment[];
  subscriptions: EnrichedSubscription[];
  patients: PatientRecord[];
  rules: AvailabilityRuleRecord[];
  blockedDates: BlockedDateRecord[];
  notifications: NotificationLogRecord[];
  storageMode: "prisma" | "local-json";
}
