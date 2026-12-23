import { NextRequest, NextResponse } from "next/server";
import { getWhatsAppUrl } from "@/config/site";
import { getAvailableSlotsForDate } from "@/lib/availability";
import { dispatchBookingNotifications } from "@/lib/notifications";
import { createBookingRecord } from "@/lib/store";
import { createBookingSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Verifique os campos obrigatórios antes de confirmar.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const input = parsed.data;

    // Confere novamente disponibilidade no servidor para evitar race condition
    const dayInfo = await getAvailableSlotsForDate(input.date);
    if (dayInfo.blocked) {
      return NextResponse.json(
        { error: dayInfo.reason || "Esta data não está disponível para agendamento." },
        { status: 409 }
      );
    }
    const matchingSlot = dayInfo.slots.find((s) => s.time === input.time);
    if (!matchingSlot || !matchingSlot.available) {
      return NextResponse.json(
        { error: "Este horário acabou de ser reservado. Escolha outro horário disponível." },
        { status: 409 }
      );
    }

    const { appointment, subscription } = await createBookingRecord({
      planType: input.planType,
      date: input.date,
      time: input.time,
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      patientNote: input.patientNote,
      lgpdAccepted: input.lgpdAccepted,
      termsAccepted: input.termsAccepted,
      useExistingSubscription: input.useExistingSubscription,
    });

    // Dispara notificações automáticas em paralelo (com retry/backoff e log persistente)
    const dispatch = await dispatchBookingNotifications(appointment);

    return NextResponse.json(
      {
        ok: true,
        appointment: {
          id: appointment.id,
          protocol: appointment.protocol,
          planType: appointment.planType,
          date: appointment.date,
          time: appointment.time,
          durationMin: appointment.durationMin,
          modality: appointment.modality,
          status: appointment.status,
          patientName: appointment.patient.fullName,
        },
        subscription: subscription
          ? {
              sessionsPerCycle: subscription.sessionsPerCycle,
              sessionsRemaining: subscription.sessionsRemaining,
            }
          : null,
        notifications: {
          emailStatus: dispatch.email.status,
          whatsappStatus: dispatch.whatsapp.status,
        },
        whatsappDirectUrl: getWhatsAppUrl(dispatch.whatsappPreviewMessage),
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof Error && error.message === "SLOT_UNAVAILABLE") {
      return NextResponse.json(
        { error: "Este horário não está mais disponível. Selecione outro." },
        { status: 409 }
      );
    }
    console.error("[POST /api/bookings]", error);
    return NextResponse.json(
      { error: "Ocorreu um erro ao registrar seu agendamento. Tente novamente." },
      { status: 500 }
    );
  }
}
