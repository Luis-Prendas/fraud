import React from "react";
import { useWebSocket } from "./hooks/useWebSocket";
import TransactionTable from "./components/TransactionTable";
import FraudChart from "./components/FraudChart";

export default function App() {
  const wsUrl =
    import.meta.env.VITE_WS_URL ||
    `${window.location.protocol === "https:" ? "wss" : "ws"}://${window.location.hostname}:4000/ws`;
  const transactions = useWebSocket(wsUrl);

  const totals = React.useMemo(() => {
    const count = transactions.length;
    const flagged = transactions.filter((t) => t.fraud_flag).length;
    const avg = count ? transactions.reduce((s, t) => s + t.fraud_score, 0) / count : 0;
    return { count, flagged, avg };
  }, [transactions]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <h1 className="text-lg font-semibold text-gray-800">Dashboard de Fraude (Tiempo Real)</h1>
          <p className="text-xs text-gray-500">Fuente: {wsUrl}</p>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <div className="text-xs text-gray-500">Eventos recibidos</div>
            <div className="text-2xl font-semibold text-gray-800">{totals.count}</div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <div className="text-xs text-gray-500">Marcados como fraude</div>
            <div className="text-2xl font-semibold text-gray-800">{totals.flagged}</div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <div className="text-xs text-gray-500">Score promedio</div>
            <div className="text-2xl font-semibold text-gray-800">{Math.round(totals.avg * 100)}</div>
          </div>
        </section>

        <section className="mb-6">
          <FraudChart transactions={transactions} />
        </section>

        <section>
          <TransactionTable transactions={transactions} />
        </section>
      </main>
    </div>
  );
}
