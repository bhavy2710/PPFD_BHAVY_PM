# PPFD_BHAVY_PM (patched)

Full-stack Vite + React frontend and Express + Sequelize (Postgres) backend.

## Setup

### Backend
1. `cd Backend`
2. create `.env` from `.env.example`
3. `npm install`
4. Start: `npm run dev` (uses nodemon) — server default port: 4000

### Frontend
1. `cd Frontend`
2. `npm install`
3. `npm run dev`
4. Open: http://localhost:5173

## Notes
- Backend expects `DATABASE_URL` (Postgres). For dev use `sequelize.sync()` in index.js (already enabled).
- Frontend uses `VITE_API_URL` if present; otherwise defaults to `http://localhost:4000/api`.