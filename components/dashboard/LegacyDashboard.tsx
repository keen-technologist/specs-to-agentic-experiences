"use client";

import { Transaction } from "@/lib/mock-data";

interface LegacyDashboardProps {
  transactions: Transaction[];
  filters: { status: string; minAmount: string };
  selectedRows: Set<string>;
  onFilterChange: (field: string, value: string) => void;
  onRowSelect: (id: string) => void;
  formValues: { recipient: string; amount: string; note: string };
  onFormChange: (field: string, value: string) => void;
}

export default function LegacyDashboard({
  transactions,
  filters,
  selectedRows,
  onFilterChange,
  onRowSelect,
  formValues,
  onFormChange,
}: LegacyDashboardProps) {
  const filtered = transactions.filter((t) => {
    if (filters.status && filters.status !== "all" && t.status !== filters.status) return false;
    if (filters.minAmount && t.amount < Number(filters.minAmount)) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Transaction Dashboard</h2>
        <span className="text-[10px] px-2 py-1 rounded bg-slate-200 text-slate-600 font-medium uppercase tracking-wide">
          Legacy UI — No AI modifications
        </span>
      </div>

      {/* Filters */}
      <div className="flex gap-4 items-end">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Status Filter</label>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange("status", e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="under_review">Under Review</option>
            <option value="declined">Declined</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Min Amount</label>
          <input
            type="number"
            value={filters.minAmount}
            onChange={(e) => onFilterChange("minAmount", e.target.value)}
            placeholder="0"
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm w-32"
          />
        </div>
        <div className="text-xs text-slate-500 pb-2">
          Showing {filtered.length} of {transactions.length} transactions
        </div>
      </div>

      {/* Transaction Table */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs uppercase text-slate-500 bg-slate-50">
              <th className="px-4 py-3 w-8"></th>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Merchant</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3 text-center">Risk</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((txn) => (
              <tr
                key={txn.id}
                className={`border-b border-slate-50 hover:bg-slate-50 transition ${
                  selectedRows.has(txn.id) ? "bg-blue-50" : ""
                }`}
              >
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedRows.has(txn.id)}
                    onChange={() => onRowSelect(txn.id)}
                    className="rounded border-slate-300"
                  />
                </td>
                <td className="px-4 py-3 font-mono text-xs">{txn.id}</td>
                <td className="px-4 py-3">{txn.date}</td>
                <td className="px-4 py-3 font-medium">{txn.merchant}</td>
                <td className="px-4 py-3 text-right font-mono">
                  ${txn.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </td>
                <td className="px-4 py-3 text-center">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
                      txn.riskScore >= 75
                        ? "text-red-600 bg-red-50"
                        : txn.riskScore >= 40
                        ? "text-amber-600 bg-amber-50"
                        : "text-green-600 bg-green-50"
                    }`}
                  >
                    {txn.riskScore}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                      {
                        approved: "bg-green-100 text-green-700",
                        pending: "bg-yellow-100 text-yellow-700",
                        declined: "bg-red-100 text-red-700",
                        under_review: "bg-blue-100 text-blue-700",
                      }[txn.status] || "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {txn.status.replace("_", " ")}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick Action Form */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
        <h3 className="text-sm font-semibold text-slate-700">Quick Action Form</h3>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs text-slate-500 mb-1">Recipient</label>
            <input
              type="text"
              value={formValues.recipient}
              onChange={(e) => onFormChange("recipient", e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
              placeholder="Email or name"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">Amount</label>
            <input
              type="text"
              value={formValues.amount}
              onChange={(e) => onFormChange("amount", e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
              placeholder="$0.00"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">Note</label>
            <input
              type="text"
              value={formValues.note}
              onChange={(e) => onFormChange("note", e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
              placeholder="Optional note"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
