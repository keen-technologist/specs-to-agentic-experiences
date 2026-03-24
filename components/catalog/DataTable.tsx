"use client";

interface DataTableProps {
  title?: string;
  columns: string[];
  rows: Record<string, string | number>[];
}

export default function DataTable({ title, columns = [], rows = [] }: DataTableProps) {
  return (
    <div className="rounded-lg bg-surface-container-lowest overflow-hidden">
      {title && (
        <div className="px-5 py-3 bg-surface-container-low">
          <h3 className="font-semibold text-on-surface">{title}</h3>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-surface-container-low text-left text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">
              {columns.map((col) => (
                <th key={col} className="px-5 py-3">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="hover:bg-surface-container-low">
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
