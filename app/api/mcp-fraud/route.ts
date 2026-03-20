import { NextResponse } from "next/server";
import { getFraudResult } from "@/lib/mock-data";

export async function POST(req: Request) {
  const body = await req.json();
  const transactionId = body.transactionId || "TXN-001";
  const result = getFraudResult(transactionId);
  return NextResponse.json(result);
}

export async function GET() {
  const result = getFraudResult("TXN-001");
  return NextResponse.json(result);
}
