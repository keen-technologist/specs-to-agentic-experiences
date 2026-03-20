import TransactionList from "@/components/catalog/TransactionList";
import RiskMetricCard from "@/components/catalog/RiskMetricCard";
import CFOSummaryCard from "@/components/catalog/CFOSummaryCard";
import AuditTrail from "@/components/catalog/AuditTrail";
import DataTable from "@/components/catalog/DataTable";
import StatCard from "@/components/catalog/StatCard";

export const CATALOG: Record<string, React.ComponentType<any>> = {
  "transaction-list": TransactionList,
  "risk-metric-card": RiskMetricCard,
  "cfo-summary-card": CFOSummaryCard,
  "audit-trail": AuditTrail,
  "data-table": DataTable,
  "stat-card": StatCard,
};
