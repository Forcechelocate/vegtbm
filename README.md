> 📈 **free trading signals — daily picks** — [subscribe here](https://194-242-56-10.sslip.io/m/gh)

<div align="center">

# CEX Exchange

A high-performance, real-time Centralized Cryptocurrency Exchange — built with a decoupled microservices architecture, sub-millisecond matching engine, live orderbooks, and a stunning professional trading UI.

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Bun](https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white)](https://bun.sh/)
[![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Redis](https://img.shields.io/badge/Redis-DD0031?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io/)
[![TimescaleDB](https://img.shields.io/badge/TimescaleDB-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.timescale.com/)
[![Docker](https://img.shields.io/badge/Docker-0db7ed?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

---

![Exchange Screenshot](public/screenshot.png)

</div>

---

## Features

- **Sub-millisecond Matching Engine** — In-memory order matching with full price-time priority
- **Real-Time Candlestick Charts** — Powered by TradingView Lightweight Charts with live OHLCV updates
- **Live Orderbook** — Depth updates streamed via WebSocket with green/red bid/ask visualization
- **Real-Time Market Data** — Live price, 24H high/low, volume, and change percentage
- **Limit & Market Orders** — Full buy/sell order placement and cancellation
- **TimescaleDB Candles** — Historical OHLCV data stored in time-series materialized views (1m, 1h, 1w)
- **Market Maker Bot** — Automated liquidity provider simulating realistic bid/ask spreads
- **Dockerized Infrastructure** — One-command startup with Redis + TimescaleDB via Docker Compose

---

## Architecture

This exchange is built as a set of decoupled, independently scalable microservices communicating via **Redis pub/sub queues**.

<div align="center">
  <img src="public/architecture.png" alt="Architecture Diagram" width="100%" style="border-radius: 8px; margin: 20px 0;" />
</div>

### Microservices Overview

| Service | Tech Stack | Responsibility |
| :--- | :--- | :--- |
| **`frontend/`** | Next.js 16, Lightweight Charts | Trading UI, real-time charts, orderbook depth and trades streaming |
| **`api/`** | Express, Bun, TypeScript | REST API for order placement/cancellation, depth, tickers, and historical candles |
| **`engine/`** | TypeScript, Bun | In-memory order matching engine, manages orderbooks and executes trades |
| **`ws/`** | WebSocket, Bun | Handles client subscriptions and broadcasts real-time updates (depth, trades, tickers) |
| **`db/`** | Bun, PostgreSQL (`pg`) | Listens to trade events, persists database records, and refreshes continuous views |
| **`marketMaker/`** | Axios, Bun | Automated market maker bot simulating realistic spreads and liquidity |

---

## Tech Stack

### **Frontend**
- [Next.js 16](https://nextjs.org/) with App Router
- [Lightweight Charts](https://tradingview.github.io/lightweight-charts/) for candlestick charts
- WebSocket client for live orderbook and price streaming
- Vanilla CSS with modern glassmorphism design

### **Backend**
- [Bun](https://bun.sh/) runtime across all microservices
- [Express](https://expressjs.com/) for HTTP API layer
- [Redis](https://redis.io/) for inter-service pub/sub messaging
- [TimescaleDB](https://www.timescale.com/) (PostgreSQL extension) for time-series OHLCV candles

---

## Project Structure

```
cex/
├── api/                  # REST API server (Express)
│   └── src/
│       ├── index.ts      # Entry point
│       ├── routes/       # order, depth, ticker, kline endpoints
│       └── RedisManager.ts
├── engine/               # Matching engine (in-memory)
│   └── src/
│       └── trade/
│           ├── Engine.ts    # Core matching logic
│           └── Orderbook.ts # Bid/Ask data structures
├── ws/                   # WebSocket server
│   └── src/index.ts
├── db/                   # Database layer
│   └── src/
│       ├── index.ts      # DB trade writer (listens Redis)
│       ├── seed-db.ts    # Seed historical price data
│       └── cron.ts       # Refresh materialized views
├── marketMaker/          # Automated market maker bot
│   └── src/index.ts
├── frontend/             # Next.js trading UI
│   └── app/
│       ├── components/   # MarketBar, Depth, SwapUi, etc.
│       ├── utils/        # ChartManager, SignalingManager
│       └── trade/        # Trading page
├── docker/
│   └── docker-compose.yml
└── public/
    ├── screenshot.png    # App screenshot
    └── architecture.png  # Architecture diagram
```

---

## Getting Started

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Bun](https://bun.sh/) v1.0+
- [Node.js](https://nodejs.org/) v18+

### 1. Clone the Repository

```bash
git clone https://github.com/HA2345567/CEX_Exchange.git
cd CEX_Exchange
```

### 2. Start Infrastructure (Redis + TimescaleDB)

```bash
cd docker
docker compose up -d
cd ..
```

### 3. Seed the Database

```bash
cd db
bun install
bun run src/seed-db.ts
cd ..
```

### 4. Start the Microservices

For a fully functioning exchange, run the following commands in separate terminal sessions:

* **Matching Engine:**
  ```bash
  cd engine && bun install && bun run src/index.ts
  ```
* **API Server:**
  ```bash
  cd api && bun install && bun run src/index.ts
  ```
* **WebSocket Server:**
  ```bash
  cd ws && bun install && bun run src/index.ts
  ```
* **DB Processor:**
  ```bash
  cd db && bun run src/index.ts
  ```
* **DB Cron (Materialized Views Refresh):**
  ```bash
  cd db && bun run src/cron.ts
  ```
* **Market Maker Bot (Optional):**
  ```bash
  cd marketMaker && bun install && bun run src/index.ts
  ```

### 5. Start the Frontend

```bash
cd frontend
bun install
bun run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/depth?market=TATA_INR` | Get current orderbook depth |
| `GET` | `/api/v1/ticker?market=TATA_INR` | Get 24H ticker stats |
| `GET` | `/api/v1/kline?market=TATA_INR&interval=1h` | Get OHLCV candlestick data |
| `POST` | `/api/v1/order` | Place a new buy/sell order |
| `DELETE` | `/api/v1/order` | Cancel an existing order |
| `GET` | `/api/v1/order/open?userId=X&market=Y` | Get open orders for a user |

---

## WebSocket Subscriptions

Connect to `ws://localhost:3001` and subscribe:

```json
// Subscribe to orderbook depth updates
{ "method": "SUBSCRIBE", "params": ["depth@TATA_INR"] }

// Subscribe to live trade stream
{ "method": "SUBSCRIBE", "params": ["trade@TATA_INR"] }

// Subscribe to ticker updates
{ "method": "SUBSCRIBE", "params": ["ticker@TATA_INR"] }
```

---

## Database Schema

The `db` service manages:
- **`tata_prices`** — Raw trade records with price, quantity, currency, and timestamp
- **`klines_1m`** — 1-minute OHLCV materialized view (TimescaleDB continuous aggregate)
- **`klines_1h`** — 1-hour OHLCV materialized view
- **`klines_1w`** — 1-week OHLCV materialized view

---

## License

MIT License — feel free to fork, extend, and build on this project.

---

<div align="center">
  Developed with TypeScript, Bun, Next.js, Redis, and TimescaleDB
</div>


---

### 📡 Daily signals

- free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
- [Get the picks →](https://194-242-56-10.sslip.io/m/gh)
