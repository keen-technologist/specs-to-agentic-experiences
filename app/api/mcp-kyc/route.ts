import { NextResponse } from "next/server";
import { getKYCResult } from "@/lib/mock-data";

export async function POST(req: Request) {
  const body = await req.json();
  const merchantName = body.merchantName || "Offshore Holdings Ltd";
  const result = getKYCResult(merchantName);
  return NextResponse.json(result);
}

export async function GET() {
  const result = getKYCResult("Offshore Holdings Ltd");
  return NextResponse.json(result);
}
