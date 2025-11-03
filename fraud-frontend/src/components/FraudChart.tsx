import React, { useMemo } from "react";
import type { Transaction } from "../hooks/useWebSocket";

interface FraudChartProps {
  transactions: Transaction[];
  maxPoints?: number;
}

// Simple SVG line chart (sin dependencias)
export const FraudChart: React.FC<FraudChartProps> = ({ transactions, maxPoints = 50 }) => {
  const { points, min, max } = useMemo(() => {
    const data = [...transactions]
      .slice(0, maxPoints)
      .map((t) => ({ ts: new Date(t.request_time).getTime(), v: t.fraud_score }))
      .reverse(); // antiguo -> reciente

    if (data.length === 0) {
      return { points: "", min: 0, max: 1 };
    }

    const vMin = Math.min(...data.map((d) => d.v));
    const vMax = Math.max(...data.map((d) => d.v));
    const xStep = data.length > 1 ? 100 / (data.length - 1) : 100;

    const scaled = data.map((d, i) => {
      const x = i * xStep;
      const y = vMax === vMin ? 50 : 100 - ((d.v - vMin) / (vMax - vMin)) * 100;
      return `${x},${y}`;
    });

    return { points: scaled.join(" "), min: vMin, max: vMax };
  }, [transactions, maxPoints]);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-700">Evolución de score de fraude</h3>
        <span className="text-xs text-gray-500">Últimos {Math.min(transactions.length, maxPoints)} eventos</span>
      </div>
      <svg viewBox="0 0 100 100" className="h-40 w-full">
        <polyline
          fill="none"
          stroke="currentColor"
          className="text-emerald-600"
          strokeWidth="2"
          points={points || "0,100 100,100"}
        />
        <line x1="0" y1="100" x2="100" y2="100" stroke="#e5e7eb" strokeWidth="1" />
        <line x1="0" y1="0" x2="100" y2="0" stroke="#e5e7eb" strokeWidth="1" />
      </svg>
      <div className="mt-2 flex justify-between text-xs text-gray-500">
        <span>Min: {Math.round(min * 100)}</span>
        <span>Max: {Math.round(max * 100)}</span>
      </div>
    </div>
  );
};

export default FraudChart;


