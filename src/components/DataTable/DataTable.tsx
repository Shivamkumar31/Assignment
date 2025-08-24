import React, { useState } from "react";
import { motion } from "framer-motion";

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [selected, setSelected] = useState<Set<string | number>>(new Set());

  const handleSort = (col: Column<T>) => {
    if (!col.sortable) return;
    if (sortKey === col.key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(col.key);
      setSortAsc(true);
    }
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0;
    const valA = a[sortKey as keyof T];
    const valB = b[sortKey as keyof T];
    if (valA < valB) return sortAsc ? -1 : 1;
    if (valA > valB) return sortAsc ? 1 : -1;
    return 0;
  });

  const toggleRow = (row: T) => {
    const newSet = new Set(selected);
    if (newSet.has(row.id)) newSet.delete(row.id);
    else newSet.add(row.id);
    setSelected(newSet);
    onRowSelect?.(data.filter((d) => newSet.has(d.id)));
  };

  if (loading) return <div className="p-4 text-center text-blue-600">Loading...</div>;
  if (data.length === 0)
    return <div className="p-4 text-center text-gray-500">No data available</div>;

  return (
    <div className="p-6 bg-gradient-to-br from-gray-100 via-white to-gray-100 rounded-2xl shadow-lg">
      <table className="w-full border-collapse overflow-hidden rounded-xl shadow-md backdrop-blur-lg">
        <thead className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white animate-gradient-x">
          <tr>
            {selectable && <th className="p-3 w-12"></th>}
            {columns.map((col) => (
              <th
                key={col.key}
                className="p-3 cursor-pointer text-left text-sm font-semibold tracking-wide select-none"
                onClick={() => handleSort(col)}
              >
                {col.title}
                {col.sortable && sortKey === col.key && (sortAsc ? " ▲" : " ▼")}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row, index) => (
            <motion.tr
              key={row.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.05 }}
              className={`transition-all ${
                selected.has(row.id)
                  ? "bg-blue-50 shadow-sm"
                  : index % 2 === 0
                  ? "bg-gray-50"
                  : "bg-white"
              } hover:bg-blue-100 hover:shadow-md`}
            >
              {selectable && (
                <td className="p-3 text-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-400"
                    checked={selected.has(row.id)}
                    onChange={() => toggleRow(row)}
                  />
                </td>
              )}
              {columns.map((col) => (
                <td key={col.key} className="p-3 text-gray-700 text-sm">
                  {String(row[col.dataIndex])}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
