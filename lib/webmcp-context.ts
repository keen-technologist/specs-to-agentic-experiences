import { Transaction } from "./mock-data";

export interface ScreenContext {
  visibleTransactions: Transaction[];
  activeFilters: { status: string; minAmount: string };
  selectedRows: string[];
  formValues: { recipient: string; amount: string; note: string };
}

export function captureScreenContext(
  transactions: Transaction[],
  filters: { status: string; minAmount: string },
  selectedRows: Set<string>,
  formValues: { recipient: string; amount: string; note: string }
): ScreenContext {
  const filtered = transactions.filter((t) => {
    if (filters.status && filters.status !== "all" && t.status !== filters.status) return false;
    if (filters.minAmount && t.amount < Number(filters.minAmount)) return false;
    return true;
  });

  return {
    visibleTransactions: filtered,
    activeFilters: filters,
    selectedRows: Array.from(selectedRows),
    formValues,
  };
}
