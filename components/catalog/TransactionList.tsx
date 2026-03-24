"use client";

import { Transaction } from "@/lib/mock-data";

interface TransactionListProps {
  title?: string;
  transactions: Transaction[];
}

const riskColor = (score: number) => {
  if (score >= 75) return "text-on-error-container bg-error-container";
  if (score >= 40) return "text-on-tertiary-container bg-tertiary-container";
  return "text-on-primary-container bg-primary-container";
};

const statusBadge = (status: string) => {
  const styles: Record<string, string> = {
    approved: "bg-primary-container text-on-primary-container",
    pending: "bg-tertiary-container text-on-tertiary-container",
    declined: "bg-error-container text-on-error-container",
    under_review: "bg-surface-container-high text-on-surface-variant",
  };
  return styles[status] || "bg-surface-container text-on-surface-variant";
};

export default function TransactionList({ title, transactions = [] }: TransactionListProps) {
  if (!transactions || !Array.isArray(transactions) || transactions.length === 0) {
    return (
      <div className="rounded-lg bg-surface-container-lowest p-5 text-sm text-on-surface-variant">
        {title && <h3 className="font-semibold text-on-surface mb-2">{title}</h3>}
        No transactions to display.
      </div>
    );
  }
  return (
    <div className="rounded-lg bg-surface-container-lowest overflow-hidden">
      {title && (
        <div className="px-7 py-4 bg-surface-container-low">
          <h3 className="font-semibold text-on-surface">{title}</h3>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-[0.875rem]">
          <thead>
            <tr className="bg-surface-container-low text-left text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-on-surface-variant">
              <th className="px-7 py-3.5">ID</th>
              <th className="px-7 py-3.5">Date</th>
              <th className="px-7 py-3.5">Merchant</th>
              <th className="px-7 py-3.5 text-right">Amount</th>
              <th className="px-7 py-3.5 text-center">Risk</th>
              <th className="px-7 py-3.5">Status</th>
              <th className="px-7 py-3.5">Country</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn) => (
              <tr key={txn.id} className="hover:bg-surface-container-low/50 transition">
                <td className="px-7 py-3.5 font-mono text-xs">{txn.id}</td>
                <td className="px-7 py-3.5 text-on-surface-variant">{txn.date}</td>
                <td className="px-7 py-3.5 font-medium text-on-surface">{txn.merchant}</td>
                <td className="px-7 py-3.5 text-right font-mono text-on-surface">
                  ${txn.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </td>
                <td className="px-7 py-3.5 text-center">
                  <span className={`inline-block px-2.5 py-0.5 rounded text-xs font-semibold ${riskColor(txn.riskScore)}`}>
                    {txn.riskScore}
                  </span>
                </td>
                <td className="px-7 py-3.5">
                  <span className={`inline-block px-2.5 py-0.5 rounded text-xs font-medium ${statusBadge(txn.status)}`}>
                    {txn.status.replace("_", " ")}
                  </span>
                </td>
                <td className="px-7 py-3.5 text-on-surface-variant">{txn.country}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
