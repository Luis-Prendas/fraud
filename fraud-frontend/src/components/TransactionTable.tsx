import React from "react";
import type { Transaction } from "../hooks/useWebSocket";
import RiskBadge from "./RiskBadge";

interface TransactionTableProps {
  transactions: Transaction[];
  limit?: number;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({ transactions, limit = 100 }) => {
  const rows = transactions.slice(0, limit);

  return (
    <div className="overflow-auto rounded-lg border border-gray-200 bg-white">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-3 py-2">ID</th>
            <th className="px-3 py-2">Usuario</th>
            <th className="px-3 py-2">Monto</th>
            <th className="px-3 py-2">USD</th>
            <th className="px-3 py-2">País</th>
            <th className="px-3 py-2">Dispositivo</th>
            <th className="px-3 py-2">Hora</th>
            <th className="px-3 py-2">Riesgo</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.id} className="border-b last:border-0 hover:bg-gray-50/50">
              <td className="px-3 py-2 font-mono text-xs text-gray-700">{t.id}</td>
              <td className="px-3 py-2">{t.user}</td>
              <td className="px-3 py-2">
                {t.amount.toLocaleString(undefined, { style: "currency", currency: t.currency })}
              </td>
              <td className="px-3 py-2">
                {t.amount_usd.toLocaleString(undefined, { style: "currency", currency: "USD" })}
              </td>
              <td className="px-3 py-2">{t.country}</td>
              <td className="px-3 py-2 capitalize">{t.device}</td>
              <td className="px-3 py-2 text-xs text-gray-500">
                {new Date(t.request_time).toLocaleTimeString()}
              </td>
              <td className="px-3 py-2">
                <RiskBadge score={t.fraud_score} flagged={t.fraud_flag} />
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td className="px-3 py-6 text-center text-gray-400" colSpan={8}>
                Sin transacciones aún
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;


