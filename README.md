# Yasmin Ahmed — Portfolio

Frontend + Backend in one project (2025–2026).

## Project structure

```text
portfolio/
  src/                 → Frontend (React + TypeScript + Tailwind)
  backend/             → Backend (Node + Express + TypeScript + MongoDB)
  start-dev.sh         → Run frontend + backend together
```

## Features

- Dark mode portfolio UI
- Projects, Hobbies, Profile, Contact form (posts to API)
- Footer with links and Luul Solutions credit
- Backend API with MongoDB (profile, projects, hobbies, contact)
- Frontend loads live data from the API (falls back to local content if offline)

### Frontend env

```bash
# portfolio/.env
# Leave empty in local dev — Vite proxies /api → http://localhost:4000
VITE_API_URL=
```

### Backend env

```bash
# portfolio/backend/.env
PORT=4000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/portfolio
CORS_ORIGIN=http://localhost:3000,http://127.0.0.1:3000,http://localhost:5173,http://127.0.0.1:5173
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=admin@luulsolutions.com
ADMIN_PASSWORD=ChangeMe123!
ADMIN_NAME=Yasmin Ahmed
```

---

## How to clone and run

### 1) Clone

```bash
git clone <YOUR_REPO_URL>
cd portfolio
```

### 2) Install dependencies

```bash
npm install
npm install --prefix backend
```

### 3) Install MongoDB

Make sure MongoDB is running locally:

```bash
mongosh --eval "db.runCommand({ ping: 1 })"
```

### 4) Seed + start both

```bash
npm run seed
chmod +x start-dev.sh
npm run dev:all
```

Or in two terminals:

```bash
# Terminal 1 — backend
npm run dev:backend

# Terminal 2 — frontend
npm run dev:frontend
```

| App | URL |
|-----|-----|
| Frontend | http://127.0.0.1:3000 |
| Admin login | http://127.0.0.1:3000/admin |
| Backend | http://localhost:4000 |
| Swagger docs | http://localhost:4000/api-docs |

Default admin (change in `.env`): `admin@luulsolutions.com` / `ChangeMe123!`

---

## Useful scripts

| Script | What it does |
|--------|----------------|
| `npm run dev:frontend` | Frontend only (`:3000`) |
| `npm run dev:backend` | Backend only (`:4000`) |
| `npm run dev:all` | Both together |
| `npm run seed` | Seed MongoDB sample data |

Supported by **Luul Solutions**.
