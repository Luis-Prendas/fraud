import React from "react";

interface RiskBadgeProps {
  score: number;
  flagged: boolean;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ score, flagged }) => {
  const scorePct = Math.round(score * 100);
  const color = flagged
    ? "bg-red-100 text-red-700 border-red-200"
    : scorePct >= 70
    ? "bg-amber-100 text-amber-700 border-amber-200"
    : "bg-emerald-100 text-emerald-700 border-emerald-200";

  const label = flagged ? "Fraude" : scorePct >= 70 ? "Riesgo" : "Bajo";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ${color}`}
      title={`Score: ${scorePct}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {label} ({scorePct})
    </span>
  );
};

export default RiskBadge;


