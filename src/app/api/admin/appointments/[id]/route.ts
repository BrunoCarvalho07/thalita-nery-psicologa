import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { updateAppointmentById } from "@/lib/store";
import { updateAppointmentSchema } from "@/lib/validation";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = updateAppointmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Dados inválidos para atualização.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const updated = await updateAppointmentById(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Agendamento não encontrado." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, appointment: updated });
  } catch (error) {
    console.error("[PATCH /api/admin/appointments/[id]]", error);
    return NextResponse.json(
      { error: "Não foi possível atualizar o agendamento." },
      { status: 500 }
    );
  }
}
