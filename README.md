# Pokedox App

A full-stack Pokédex with a Node/Express + MongoDB API and a Next.js frontend.

## Backend

1. `cd backend`
2. Copy env: `cp .env.example .env` then adjust `MONGODB_URI`, `PORT` if needed.
3. Install deps: `npm install`
4. Run development: `npm run dev`
5. Build + start production: `npm run build` then `npm start`

Notes:

- API base path: `http://localhost:5000/api` (main route: `/api/pokemons`).

## Frontend

1. `cd frontend`
2. Install deps: `npm install`
3. Run development: `npm run dev`
4. Build + start production: `npm run build` then `npm start`

Optional frontend env:

- `NEXT_PUBLIC_API_BASE_URL` (defaults to `http://localhost:5000/api`).

## Quick Structure

- `backend/`: Express API (`/api/pokemons`), TypeScript, MongoDB.
- `frontend/`: Next.js 16 App router, React 19, Tailwind 4, lucide-react icons.
