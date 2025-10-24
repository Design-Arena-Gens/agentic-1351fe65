import { NextRequest, NextResponse } from "next/server";
import { generateHoroscope, type HoroscopeInput } from "@/lib/horoscope";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as HoroscopeInput;
    if (!body?.dateOfBirth) {
      return NextResponse.json({ error: "dateOfBirth is required" }, { status: 400 });
    }
    const data = generateHoroscope(body);
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Internal Error" }, { status: 400 });
  }
}
