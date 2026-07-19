# Yasmin Ahmed — Portfolio

Frontend + Backend portfolio project (2025–2026).

## Project structure

```text
luulsolutions/
  portfolio/            → Frontend (React + TypeScript + Tailwind)
  portfolio-backend/    → Backend (Node + Express + TypeScript + MongoDB)
```

## Features

- Dark mode portfolio UI
- Projects, Hobbies, **Profile screen**, Contact form (posts to API)
- **Footer** with links and Luul Solutions credit
- Backend API with MongoDB (profile, projects, hobbies, contact)
- Frontend loads live data from the API (falls back to local content if offline)

### Frontend env

```bash
# portfolio/.env
VITE_API_URL=http://localhost:4000
```

---

## How to clone and run (frontend + backend together)

### 1) Clone

If both folders are in one GitHub repo:

```bash
git clone <YOUR_REPO_URL>
cd luulsolutions
```

If they are separate repos:

```bash
git clone <FRONTEND_REPO_URL> portfolio
git clone <BACKEND_REPO_URL> portfolio-backend
```

### 2) Install MongoDB

Make sure MongoDB is running locally:

```bash
# check
mongosh --eval "db.runCommand({ ping: 1 })"
```

### 3) Start Backend (Terminal 1)

```bash
cd portfolio-backend
npm install
npm run seed
npm run dev
```

Backend runs at: **http://localhost:4000**

### 4) Start Frontend (Terminal 2)

Open a **new terminal** window/tab:

```bash
cd portfolio
npm install
npm run dev
```

Frontend runs at: **http://127.0.0.1:3000**

---

## Quick run (both at once)

From `luulsolutions` folder:

```bash
chmod +x start-dev.sh
./start-dev.sh
```

This starts backend on **4000** and frontend on **3000**.

---

## Useful URLs

| App | URL |
|-----|-----|
| Frontend | http://127.0.0.1:3000 |
| Backend | http://localhost:4000 |
| Swagger docs | http://localhost:4000/api-docs |
| Profile API | http://localhost:4000/api/profile |
| Projects API | http://localhost:4000/api/projects |

---

## Notes

- Keep **two terminals** open: one for backend, one for frontend.
- If port 3000 is busy:
  ```bash
  kill -9 $(lsof -tiTCP:3000 -sTCP:LISTEN)
  npm run dev
  ```
- Supported by **Luul Solutions**.
