import { NextResponse } from "next/server";
import { transactions, getFraudResult } from "@/lib/mock-data";

// GET: Serve the agent card (normally at /.well-known/agent.json)
export async function GET() {
  const agentCard = {
    name: "Adaptive Banking Agent",
    description: "Transaction review and fraud intelligence",
    version: "1.0",
    capabilities: ["transaction-review", "fraud-score", "spending-summary"],
    a2a_endpoint: "/api/a2a",
    mcp_endpoint: "/api/mcp-fraud",
    auth: { type: "bearer" },
  };
  return NextResponse.json(agentCard);
}

// POST: Handle A2A request from partner agent — return A2UI spec
export async function POST(req: Request) {
  const body = await req.json();
  const capability = body.capability || "transaction-review";

  if (capability === "transaction-review") {
    const highRisk = transactions.filter((t) => t.riskScore > 75);
    const a2uiSpec = {
      components: [
        {
          type: "risk-metric-card",
          props: {
            title: "High-Risk Transactions",
            value: highRisk.length,
            subtitle: "Transactions with risk score > 75",
            variant: "danger",
            trend: "up",
          },
        },
        {
          type: "transaction-list",
          props: {
            title: "Flagged for Review",
            transactions: highRisk,
          },
        },
      ],
    };
    return NextResponse.json({ status: "success", a2ui_spec: a2uiSpec });
  }

  if (capability === "fraud-score") {
    const transactionId = body.transactionId || "TXN-001";
    const result = getFraudResult(transactionId);
    return NextResponse.json({ status: "success", fraud: result });
  }

  return NextResponse.json({ status: "error", message: "Unknown capability" }, { status: 400 });
}
