import { useEffect, useRef, useState } from "react";

export interface Transaction {
  id: number;
  user: string;
  amount: number;
  currency: string;
  exchange_rate: number;
  amount_usd: number;
  country: string;
  ip_address: string;
  device: "mobile" | "desktop" | "tablet";
  request_time: string;
  processed_time: string;
  fraud_score: number;
  fraud_flag: boolean;
  review_status: "approved" | "rejected" | "manual_review";
}

export function useWebSocket(url: string, maxItems = 1000) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const retryRef = useRef(0);
  const wsRef = useRef<WebSocket | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    let alive = true;

    const connect = () => {
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        console.log("🔗 Conectado al WebSocket");
        retryRef.current = 0;
      };

      ws.onclose = () => {
        console.log("❌ Desconectado del WebSocket");
        if (!alive) return;
        const delay = Math.min(30000, 1000 * 2 ** retryRef.current++);
        timerRef.current = window.setTimeout(connect, delay);
      };

      ws.onerror = () => {
        ws.close();
      };

      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.type === "NEW_TRANSACTION") {
          setTransactions((prev) => {
            const next = [msg.data, ...prev];
            if (next.length > maxItems) next.length = maxItems;
            return next;
          });
        }
      };
    };

    connect();

    return () => {
      alive = false;
      if (timerRef.current) clearTimeout(timerRef.current);
      wsRef.current?.close();
    };
  }, [url, maxItems]);

  return transactions;
}
