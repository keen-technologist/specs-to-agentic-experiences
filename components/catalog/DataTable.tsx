"use client";

interface DataTableProps {
  title?: string;
  columns: string[];
  rows: Record<string, string | number>[];
}

export default function DataTable({ title, columns = [], rows = [] }: DataTableProps) {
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
              {columns.map((col) => (
                <th key={col} className="px-5 py-3">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b border-slate-50 hover:bg-slate-50">
                {columns.map((col) => (
                  <td key={col} className="px-5 py-3">{row[col] ?? ""}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
