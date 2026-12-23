import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { getDashboardOverview } from "@/lib/store";

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const overview = await getDashboardOverview();
    return NextResponse.json(overview);
  } catch (error) {
    console.error("[GET /api/admin/overview]", error);
    return NextResponse.json(
      { error: "Não foi possível carregar os dados do painel." },
      { status: 500 }
    );
  }
}
