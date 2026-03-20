"use client";

import { Transaction } from "@/lib/mock-data";

interface TransactionListProps {
  title?: string;
  transactions: Transaction[];
}

const riskColor = (score: number) => {
  if (score >= 75) return "text-red-600 bg-red-50";
  if (score >= 40) return "text-amber-600 bg-amber-50";
  return "text-green-600 bg-green-50";
};

const statusBadge = (status: string) => {
  const styles: Record<string, string> = {
    approved: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    declined: "bg-red-100 text-red-700",
    under_review: "bg-blue-100 text-blue-700",
  };
  return styles[status] || "bg-gray-100 text-gray-700";
};

export default function TransactionList({ title, transactions = [] }: TransactionListProps) {
  if (!transactions || !Array.isArray(transactions) || transactions.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-500">
        {title && <h3 className="font-semibold text-slate-800 mb-2">{title}</h3>}
        No transactions to display.
      </div>
    );
  }
  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {title && (
        <div className="px-5 py-3 border-b border-slate-100 bg-slate-50">
          <h3 className="font-semibold text-slate-800">{title}</h3>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs uppercase text-slate-500">
              <th className="px-5 py-3">ID</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3">Merchant</th>
              <th className="px-5 py-3 text-right">Amount</th>
              <th className="px-5 py-3 text-center">Risk</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Country</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn) => (
              <tr key={txn.id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                <td className="px-5 py-3 font-mono text-xs">{txn.id}</td>
                <td className="px-5 py-3">{txn.date}</td>
                <td className="px-5 py-3 font-medium">{txn.merchant}</td>
                <td className="px-5 py-3 text-right font-mono">
                  ${txn.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </td>
                <td className="px-5 py-3 text-center">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${riskColor(txn.riskScore)}`}>
                    {txn.riskScore}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${statusBadge(txn.status)}`}>
                    {txn.status.replace("_", " ")}
                  </span>
                </td>
                <td className="px-5 py-3 text-slate-600">{txn.country}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
