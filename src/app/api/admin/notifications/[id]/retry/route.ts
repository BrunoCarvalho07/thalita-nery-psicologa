import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { retryNotification } from "@/lib/notifications";
import {
  getEnrichedAppointmentById,
  getNotificationLogById,
} from "@/lib/store";

export async function POST(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    const log = await getNotificationLogById(id);
    if (!log) {
      return NextResponse.json({ error: "Log não encontrado." }, { status: 404 });
    }
    const appointment = await getEnrichedAppointmentById(log.appointmentId);
    if (!appointment) {
      return NextResponse.json({ error: "Agendamento relacionado não encontrado." }, { status: 404 });
    }

    const updated = await retryNotification(log.channel, appointment, log.id);
    return NextResponse.json({ ok: true, notification: updated });
  } catch (error) {
    console.error("[POST /api/admin/notifications/[id]/retry]", error);
    return NextResponse.json(
      { error: "Erro ao reenviar notificação." },
      { status: 500 }
    );
  }
}
