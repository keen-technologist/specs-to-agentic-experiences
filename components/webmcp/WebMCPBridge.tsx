"use client";

import { useEffect, useRef } from "react";
import type { Transaction } from "@/lib/mock-data";
import type { ScreenContext } from "@/lib/webmcp-context";

type MArgs = Record<string, unknown>;

interface WebMCPBridgeProps {
  screenContext: ScreenContext;
  onFilterChange: (field: string, value: string) => void;
  onSelectRows: (ids: string[]) => void;
  onFormChange: (field: string, value: string) => void;
  transactions: Transaction[];
}

declare class WebMCP {
  constructor(options?: Record<string, unknown>);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  registerTool(name: string, description: string, schema: any, handler: any): void;
  registerResource(name: string, description: string, options: any, handler: any): void;
  registerPrompt(name: string, description: string, args: any, handler: any): void;
}

export default function WebMCPBridge({
  screenContext,
  onFilterChange,
  onSelectRows,
  onFormChange,
  transactions,
}: WebMCPBridgeProps) {
  const mcpRef = useRef<WebMCP | null>(null);
  const contextRef = useRef(screenContext);
  const transactionsRef = useRef(transactions);

  // Keep refs up to date
  contextRef.current = screenContext;
  transactionsRef.current = transactions;

  useEffect(() => {
    // Dynamically load WebMCP script
    const script = document.createElement("script");
    script.src = "/webmcp.js";
    script.onload = () => {
      // @ts-expect-error WebMCP is loaded globally from script
      const mcp = new window.WebMCP({
        color: "#6366f1",
        position: "bottom-left",
        size: "36px",
        padding: "16px",
      });
      mcpRef.current = mcp;

      // --- TOOLS ---

      mcp.registerTool(
        "get_dashboard_context",
        "Get the current dashboard state including visible transactions, active filters, selected rows, and form values",
        { type: "object", properties: {} },
        () => {
          const ctx = contextRef.current;
          return {
            content: [
              {
                type: "text",
                text: JSON.stringify(ctx, null, 2),
              },
            ],
          };
        }
      );

      mcp.registerTool(
        "get_all_transactions",
        "Get the full list of banking transactions with all fields (id, date, amount, merchant, category, riskScore, flagged, status, country, reviewedBy)",
        { type: "object", properties: {} },
        () => {
          return {
            content: [
              {
                type: "text",
                text: JSON.stringify(transactionsRef.current, null, 2),
              },
            ],
          };
        }
      );

      mcp.registerTool(
        "apply_filter",
        "Apply a filter to the transaction dashboard. Use field 'status' with values: all, pending, approved, under_review, declined. Use field 'minAmount' with a numeric string.",
        {
          type: "object",
          properties: {
            field: {
              type: "string",
              description: "Filter field: 'status' or 'minAmount'",
            },
            value: {
              type: "string",
              description: "Filter value",
            },
          },
          required: ["field", "value"],
        },
        (args: MArgs) => {
          onFilterChange(args.field as string, args.value as string);
          return {
            content: [
              {
                type: "text",
                text: `Filter applied: ${args.field} = ${args.value}`,
              },
            ],
          };
        }
      );

      mcp.registerTool(
        "select_rows",
        "Select specific transaction rows by their IDs. Provide an array of transaction IDs.",
        {
          type: "object",
          properties: {
            ids: {
              type: "string",
              description:
                "Comma-separated transaction IDs (e.g. 'TXN-001,TXN-003,TXN-011')",
            },
          },
          required: ["ids"],
        },
        (args: MArgs) => {
          const ids = (args.ids as string).split(",").map((s) => s.trim());
          onSelectRows(ids);
          return {
            content: [
              {
                type: "text",
                text: `Selected ${ids.length} rows: ${ids.join(", ")}`,
              },
            ],
          };
        }
      );

      mcp.registerTool(
        "fill_form",
        "Fill a field in the Quick Action Form on the dashboard. Fields: 'recipient' (email/name), 'amount' (dollar amount), 'note' (description).",
        {
          type: "object",
          properties: {
            fieldId: {
              type: "string",
              description: "Form field: 'recipient', 'amount', or 'note'",
            },
            value: {
              type: "string",
              description: "Value to set",
            },
          },
          required: ["fieldId", "value"],
        },
        (args: MArgs) => {
          onFormChange(args.fieldId as string, args.value as string);
          return {
            content: [
              {
                type: "text",
                text: `Form field '${args.fieldId}' set to '${args.value}'`,
              },
            ],
          };
        }
      );

      mcp.registerTool(
        "get_high_risk_transactions",
        "Get all transactions with risk score above 75",
        { type: "object", properties: {} },
        () => {
          const highRisk = transactionsRef.current.filter(
            (t) => t.riskScore > 75
          );
          return {
            content: [
              {
                type: "text",
                text: JSON.stringify(highRisk, null, 2),
              },
            ],
          };
        }
      );

      // --- RESOURCES ---

      mcp.registerResource(
        "dashboard-context",
        "Live dashboard screen state (transactions, filters, selections, form values)",
        { uri: "dashboard://context", mimeType: "application/json" },
        () => {
          return {
            contents: [
              {
                uri: "dashboard://context",
                mimeType: "application/json",
                text: JSON.stringify(contextRef.current, null, 2),
              },
            ],
          };
        }
      );

      mcp.registerResource(
        "transactions",
        "All banking transactions",
        { uri: "dashboard://transactions", mimeType: "application/json" },
        () => {
          return {
            contents: [
              {
                uri: "dashboard://transactions",
                mimeType: "application/json",
                text: JSON.stringify(transactionsRef.current, null, 2),
              },
            ],
          };
        }
      );

      // --- PROMPTS ---

      mcp.registerPrompt(
        "review-high-risk",
        "Generate a risk review summary for high-risk transactions on the dashboard",
        [
          {
            name: "focus",
            description:
              "Specific focus area: 'all', 'international', 'flagged'",
            required: false,
          },
        ],
        (args: MArgs) => {
          const ctx = contextRef.current;
          const highRisk = transactionsRef.current.filter(
            (t) => t.riskScore > 75
          );
          return {
            messages: [
              {
                role: "user",
                content: {
                  type: "text",
                  text: `Review these high-risk banking transactions and provide a CFO-level summary with recommended actions:\n\n${JSON.stringify(highRisk, null, 2)}\n\nCurrent dashboard state:\n- Active filters: ${JSON.stringify(ctx.activeFilters)}\n- Selected rows: ${ctx.selectedRows.join(", ") || "none"}\n\nFocus: ${(args.focus as string) || "all"}`,
                },
              },
            ],
          };
        }
      );
    };

    document.body.appendChild(script);

    return () => {
      // Cleanup: remove widget on unmount
      const widget = document.querySelector("[data-webmcp-widget]");
      if (widget) widget.remove();
      script.remove();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return null; // This component only has side effects
}
