# Fraud Realtime Demo

Un pequeño sistema de streaming de transacciones con detección de fraude de ejemplo para portafolio. Consta de un backend en Node.js/TypeScript que genera transacciones sintéticas, las persiste y emite en tiempo real vía WebSocket, y un frontend en React/Vite que visualiza el flujo en vivo con métricas y tabla.

---

## 🎯 Objetivo

- Simular un flujo de eventos financieros en tiempo real.
- Calcular un `fraud_score` simple y marcar transacciones de riesgo.
- Exponer los eventos mediante WebSocket y un endpoint REST de historial.
- Mostrar un dashboard ligero con métricas, gráfico y tabla en vivo.

---

## 🧱 Arquitectura

- `fraud-backend` (Node.js + Express + ws + TypeScript)
  - Genera transacciones sintéticas con `@faker-js/faker`.
  - Persiste en `src/data/transactions.json` y mantiene una caché en memoria.
  - Expone HTTP en `/:PORT` y WebSocket en `/ws`.
- `fraud-frontend` (React 19 + Vite + Tailwind CSS)
  - Se conecta al WebSocket del backend.
  - Renderiza métricas, gráfico simple SVG y tabla de transacciones.

Diagrama (alto nivel):

Cliente (React) ⇄ WebSocket /ws ⇐ Backend (generator → broadcast) → Persistencia JSON
                                   ⇑ REST /transactions (histórico desde caché)

---

## 📂 Estructura de carpetas

- `fraud-backend/src/server.ts`: servidor Express + arranque WS + generator
- `fraud-backend/src/generator.ts`: generación periódica, caché y escritura a JSON
- `fraud-backend/src/wsManager.ts`: inicialización y broadcast por WebSocket
- `fraud-backend/src/utils/randomTransaction.ts`: esquema y generador de transacciones
- `fraud-backend/src/config.ts`: configuración vía variables de entorno
- `fraud-backend/src/data/transactions.json`: historial persistido
- `fraud-frontend/src/hooks/useWebSocket.ts`: hook con reconexión exponencial y buffer
- `fraud-frontend/src/components/*`: `FraudChart`, `TransactionTable`, `RiskBadge`
- `fraud-frontend/src/App.tsx`: layout y métricas

---

## ⚙️ Requisitos

- Node.js 18+ (recomendado 20+)
- npm 9+

---

## 🚀 Puesta en marcha

Instalar dependencias en ambos proyectos:

```bash
cd fraud-backend && npm install
cd ../fraud-frontend && npm install
```

### Backend (desarrollo)

```bash
cd fraud-backend
npm run dev
```

Por defecto arranca en `http://localhost:4000` con WebSocket en `ws://localhost:4000/ws`.

Variables de entorno soportadas (crear `.env` opcionalmente):

- `PORT` (default `4000`)
- `GENERATION_INTERVAL_MS` (default `10000`) → intervalo entre eventos
- `CORS_ORIGIN` (default `*`)

### Frontend (desarrollo)

```bash
cd fraud-frontend
npm run dev
```

El frontend infiere la URL de WS así:

- Si hay `VITE_WS_URL`, la usa (ej. `ws://localhost:4000/ws`).
- Si no, construye `ws(s)://<host>:4000/ws` según protocolo.

Para cambiar la URL explícitamente, crear `.env` en `fraud-frontend/`:

```env
VITE_WS_URL=ws://localhost:4000/ws
```

---

## 🛠️ API Backend

HTTP base: `http://localhost:4000`

- GET `/transactions`
  - Retorna JSON con el historial en caché (se carga desde `transactions.json` al iniciar y se actualiza conforme llegan eventos nuevos).

Ejemplo:

```bash
curl http://localhost:4000/transactions | jq '.[:2]'
```

### WebSocket

- Ruta: `/ws`
- Mensajes emitidos por el servidor (solo broadcast):

```json
{
  "type": "NEW_TRANSACTION",
  "data": {
    "id": 123,
    "user": "Jane Doe",
    "amount": 199.9,
    "currency": "USD",
    "exchange_rate": 0.92,
    "amount_usd": 183.91,
    "country": "US",
    "ip_address": "203.0.113.10",
    "device": "desktop",
    "request_time": "2025-11-03T12:34:56.000Z",
    "processed_time": "2025-11-03T12:34:56.100Z",
    "fraud_score": 0.71,
    "fraud_flag": true,
    "review_status": "manual_review"
  }
}
```

---

## 📈 Frontend

- Hook `useWebSocket(url, maxItems=1000)`:
  - Maneja reconexión exponencial, cierre limpio y buffer limitado.
  - Inserta eventos nuevos al inicio para que el dashboard muestre lo más reciente.
- Componentes principales:
  - `FraudChart`: gráfico SVG simple de la evolución de `fraud_score`.
  - `TransactionTable`: tabla paginada-ligera con formato de moneda y badges.
  - `RiskBadge`: etiqueta visual según `fraud_score` y `fraud_flag`.

---

## 🧪 Datos generados

- El backend persiste todas las transacciones en `fraud-backend/src/data/transactions.json`.
- El esquema se define en `randomTransaction.ts`. Campos clave:
  - `fraud_score` ∈ [0,1], `fraud_flag = fraud_score > 0.7`.
  - `review_status`: `approved` | `rejected` | `manual_review` (cuando hay flag).

---

## 💡 Puntos fuertes (para portafolio)

- **Tiempo real**: Streaming vía WebSocket con reconexión automática en el cliente.
- **Simplicidad robusta**: Persistencia en JSON + caché en memoria, suficiente para demos.
- **Tipado completo**: TypeScript end-to-end (backend y contratos en el frontend).
- **UI cuidada**: Dashboard minimalista con métricas, gráfico y tabla responsive.
- **Configuración flexible**: Variables de entorno para puerto, intervalo y CORS.
- **Código limpio**: Separación clara entre `server`, `wsManager`, `generator` y `utils`.

---

## 🧭 Roadmap sugerido

- Filtros/búsqueda en UI (por país, dispositivo, rango de score).
- Exportación CSV del histórico.
- Almacenamiento en base de datos (SQLite/Postgres) con índices de consulta.
- Autenticación básica para el canal WS.
- Despliegue con Docker Compose (backend + frontend reverse proxy).

---

## 📜 Scripts útiles

### Backend

- `npm run dev`: ejecutar con `ts-node` (desarrollo)
- `npm run build`: compilar a `dist/`
- `npm run start`: ejecutar compilado

### Frontend

- `npm run dev`: servidor de desarrollo Vite
- `npm run build`: build de producción
- `npm run preview`: previsualización del build

---

## 📄 Licencia

MIT
