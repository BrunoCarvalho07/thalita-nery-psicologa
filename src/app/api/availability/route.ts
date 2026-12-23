import { NextRequest, NextResponse } from "next/server";
import { getAvailableSlotsForDate } from "@/lib/availability";
import { dateRegex } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date");
  if (!date || !dateRegex.test(date)) {
    return NextResponse.json(
      { error: "Informe uma data válida no formato AAAA-MM-DD." },
      { status: 400 }
    );
  }

  try {
    const data = await getAvailableSlotsForDate(date);
    return NextResponse.json(data);
  } catch (error) {
    console.error("[GET /api/availability]", error);
    return NextResponse.json(
      { error: "Não foi possível carregar os horários disponíveis." },
      { status: 500 }
    );
  }
}
