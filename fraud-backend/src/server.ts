import express from "express";
import cors from "cors";
import http from "http";
import { CONFIG } from "./config";
import { startGenerator, getTransactionsCache } from "./generator";
import { initWebSocket } from "./wsManager";

const app = express();
const server = http.createServer(app); // Servidor HTTP base para Express + WS

app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));

// Endpoint opcional para obtener todo el historial (desde caché en memoria)
app.get("/transactions", (_, res) => {
  const data = getTransactionsCache();
  res.json(data);
});

server.listen(CONFIG.PORT, () => {
  console.log(`🚀 Servidor HTTP en http://localhost:${CONFIG.PORT}`);
  initWebSocket(server);
  startGenerator();
});
