import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import {
  addBlockedDate,
  removeBlockedDate,
  replaceAvailabilityRules,
} from "@/lib/store";
import {
  blockedDateSchema,
  updateAvailabilityRulesSchema,
} from "@/lib/validation";

export async function PUT(request: NextRequest) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = updateAvailabilityRulesSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Regras de disponibilidade inválidas." },
        { status: 400 }
      );
    }
    const rules = await replaceAvailabilityRules(
      parsed.data.rules.map(({ id: _id, ...rest }) => rest)
    );
    return NextResponse.json({ ok: true, rules });
  } catch (error) {
    console.error("[PUT /api/admin/availability]", error);
    return NextResponse.json(
      { error: "Não foi possível salvar a grade de horários." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = blockedDateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Data de bloqueio inválida." }, { status: 400 });
    }
    const blocked = await addBlockedDate(parsed.data.date, parsed.data.reason);
    return NextResponse.json({ ok: true, blocked }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/admin/availability]", error);
    return NextResponse.json({ error: "Erro ao bloquear data." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID obrigatório." }, { status: 400 });
  }
  await removeBlockedDate(id);
  return NextResponse.json({ ok: true });
}
