import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { createSubscriptionRecord, updateSubscriptionAction } from "@/lib/store";
import {
  createSubscriptionSchema,
  patchSubscriptionSchema,
} from "@/lib/validation";

export async function POST(request: NextRequest) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = createSubscriptionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Dados inválidos para assinatura." }, { status: 400 });
    }
    const created = await createSubscriptionRecord(parsed.data);
    return NextResponse.json({ ok: true, subscription: created }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/admin/subscriptions]", error);
    return NextResponse.json({ error: "Erro ao criar plano mensal." }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = patchSubscriptionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Ação inválida." }, { status: 400 });
    }
    const updated = await updateSubscriptionAction(
      parsed.data.id,
      parsed.data.action,
      parsed.data.status
    );
    if (!updated) {
      return NextResponse.json({ error: "Assinatura não encontrada." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, subscription: updated });
  } catch (error) {
    console.error("[PATCH /api/admin/subscriptions]", error);
    return NextResponse.json({ error: "Erro ao atualizar créditos." }, { status: 500 });
  }
}
