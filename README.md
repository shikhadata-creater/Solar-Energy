# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Backend API

The Express backend is in `server/` and separates configuration, database access,
repositories, controllers, and routes. Its health endpoint checks PostgreSQL and
GeoServer independently:

```text
GET http://localhost:8060/api/health
```

Copy `server/.env.example` to `server/.env`, then set the GeoServer base URL and
either `DATABASE_URL` or all five `DB_*` connection values. Do not commit
`server/.env`.

Run the API from the `server` directory:

```powershell
npm install
npm run dev
```

The Vite dev server proxies `/api` requests to port 8060. The backend currently
provides `GET /api/solar/summary`, which aggregates counts and capacity metrics
from GeoServer WFS data. PostgreSQL connectivity is checked separately; direct
solar database queries still require the PostgreSQL table and column schema.
