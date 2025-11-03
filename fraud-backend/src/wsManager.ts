import { WebSocketServer, WebSocket } from "ws";
import http from "http";
import type { Transaction } from "./utils/randomTransaction";

let wss: WebSocketServer | null = null;

export function initWebSocket(server: http.Server) {
  wss = new WebSocketServer({ server, path: "/ws" });

  wss.on("connection", (ws: WebSocket) => {
    console.log("🔗 Nuevo cliente conectado al WebSocket");

    ws.on("close", () => {
      console.log("❌ Cliente desconectado del WebSocket");
    });
  });

  console.log("📡 WebSocket listo en /ws");
}

export function broadcastTransaction(transaction: Transaction) {
  if (!wss) return;
  const payload = JSON.stringify({ type: "NEW_TRANSACTION", data: transaction });
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  });
}
