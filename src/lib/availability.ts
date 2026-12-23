import {
  getActiveAppointmentsForDate,
  getAvailabilityRules,
  getBlockedDates,
} from "@/lib/store";
import {
  getDayOfWeekFromDateStr,
  getNowTimeSaoPaulo,
  getTodaySaoPaulo,
} from "@/lib/utils";
import type { TimeSlot } from "@/lib/types";

function toMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function fromMinutes(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export async function getAvailableSlotsForDate(date: string): Promise<{
  date: string;
  blocked: boolean;
  reason?: string;
  slots: TimeSlot[];
}> {
  const today = getTodaySaoPaulo();
  if (date < today) {
    return {
      date,
      blocked: true,
      reason: "Data anterior ao dia atual.",
      slots: [],
    };
  }

  const [rules, blockedDates, existingAppointments] = await Promise.all([
    getAvailabilityRules(),
    getBlockedDates(),
    getActiveAppointmentsForDate(date),
  ]);

  const blocked = blockedDates.find((b) => b.date === date);
  if (blocked) {
    return {
      date,
      blocked: true,
      reason: blocked.reason || "Data bloqueada na agenda.",
      slots: [],
    };
  }

  const dayOfWeek = getDayOfWeekFromDateStr(date);
  const activeRules = rules.filter((r) => r.dayOfWeek === dayOfWeek && r.active);
  if (activeRules.length === 0) {
    return {
      date,
      blocked: false,
      reason: "Sem horários configurados para este dia da semana.",
      slots: [],
    };
  }

  const takenTimes = new Set(existingAppointments.map((a) => a.time));
  const nowMinutes = date === today ? toMinutes(getNowTimeSaoPaulo()) + 60 : -1;

  const slotMap = new Map<string, TimeSlot>();

  for (const rule of activeRules) {
    const start = toMinutes(rule.startTime);
    const end = toMinutes(rule.endTime);
    const step = Math.max(30, rule.slotMinutes + rule.bufferMinutes);

    for (let cursor = start; cursor + rule.slotMinutes <= end; cursor += step) {
      const time = fromMinutes(cursor);
      const isPast = cursor < nowMinutes;
      const isTaken = takenTimes.has(time);

      slotMap.set(time, {
        time,
        available: !isPast && !isTaken,
        reason: isPast ? "Encerrado" : isTaken ? "Reservado" : undefined,
      });
    }
  }

  const slots = Array.from(slotMap.values()).sort((a, b) =>
    a.time.localeCompare(b.time)
  );

  return { date, blocked: false, slots };
}
