import fs from "fs";
import path from "path";
import { generateTransaction, type Transaction } from "./utils/randomTransaction";
import { CONFIG } from "./config";
import { broadcastTransaction } from "./wsManager";

const filePath = path.join(__dirname, "data", "transactions.json");

if (!fs.existsSync(filePath)) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, "[]");
}

let cache: Transaction[] = [];

async function initCache() {
  try {
    const content = await fs.promises.readFile(filePath, "utf-8");
    cache = JSON.parse(content || "[]");
  } catch {
    cache = [];
  }
}

export function getTransactionsCache() {
  return cache;
}

export function startGenerator() {
  console.log(`🕒 Generación automática cada ${CONFIG.INTERVAL / 1000}s...`);
  // Inicializar caché desde disco una vez
  void initCache();

  setInterval(async () => {
    const newTx = generateTransaction();
    cache.push(newTx);
    try {
      await fs.promises.writeFile(filePath, JSON.stringify(cache, null, 2));
    } catch {
      // ignorar errores de escritura para no bloquear el broadcast
    }

    console.log(`➕ Transacción: ${newTx.user} (${newTx.amount} ${newTx.currency})`);

    // 🔥 Enviar a clientes WebSocket
    broadcastTransaction(newTx);
  }, CONFIG.INTERVAL);
}
