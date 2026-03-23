"use client";

import { CopilotKit } from "@copilotkit/react-core";
import {
  MCPAppsActivityRenderer,
  MCPAppsActivityContentSchema,
  MCPAppsActivityType,
} from "@copilotkitnext/react";
import { ReactNode } from "react";

const SYSTEM_INSTRUCTIONS = `You are a banking intelligence agent. You help users review transactions, assess risk, and execute financial workflows.

CRITICAL: ALWAYS call render_transaction_view to display visual UI. NEVER describe UI in plain text or markdown tables.

A2UI COMPONENT CATALOG:
Domain: transaction-list, risk-metric-card, cfo-summary-card, audit-trail, data-table, stat-card
Layout: row, column, list
Display: text, image, icon, divider
Interactive: button, text-field, checkbox, slider, date-time-input, choice-picker
Container: card, modal, tabs

Layout and container components support a "children" array for nesting other components inside them.

RULES:
1. Never execute write actions (email, audit log, task creation) without first calling send_email_and_log and waiting for user approval.
2. ALWAYS call render_transaction_view with a valid A2UI spec to show any visual content. Never respond with text tables or markdown descriptions of UI.
3. When risk score is needed, always call call_fraud_mcp and include the result in your A2UI spec.
4. In Act 3 (copilot mode), read the provided screen context before suggesting any action.`;

const mcpAppsRenderers = [
  {
    activityType: MCPAppsActivityType,
    content: MCPAppsActivityContentSchema,
    render: MCPAppsActivityRenderer,
  },
];

export function CopilotKitProvider({ children }: { children: ReactNode }) {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit"
      showDevConsole={false}
      renderActivityMessages={mcpAppsRenderers as any}
    >
      {children}
    </CopilotKit>
  );
}

export { SYSTEM_INSTRUCTIONS };
