# Ops for Intelligent Server Scaling - Frontend

Production-style DevOps dashboard frontend with real-time simulated data, scaling controls, server operations, alerts, analytics, and mock authentication.

## Tech Stack

- React + TypeScript + Vite
- Zustand for app state
- React Router for routing
- Recharts for visualizations
- Lucide icons

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Implemented Pages

- `Dashboard`: real-time CPU/memory/network/instances, status badges, charts, time filters
- `Scaling Control`: auto/manual mode, thresholds, min/max server limits, save feedback
- `Server Instances`: filter, search, sort, and restart/terminate/inspect actions
- `Alerts`: info/warning/critical alerts with acknowledge and dismiss actions
- `Analytics`: historical trends, cost vs usage, predicted demand line
- `Auth (Mock)`: login/signup with validation and role placeholders

## Architecture

- `src/components` reusable UI pieces
- `src/pages` route-level views
- `src/services` mock API providers
- `src/store` centralized app state
- `src/utils` formatting helpers
- `src/hooks` real-time simulation hook

## Backend Integration

Mock service layer in `src/services/mockApi.ts` mirrors these endpoints:

- `GET /metrics`
- `GET /servers`
- `POST /scale/config`
- `GET /alerts`

Replace mock methods with real HTTP calls when backend is ready.
