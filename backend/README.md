# Portfolio Backend

API for Yasmin Ahmed portfolio. Lives inside the main portfolio project at `backend/`.

## Stack

| Package | Purpose |
|---------|---------|
| Node.js | Runtime |
| Express.js | HTTP server |
| TypeScript | Typed JavaScript |
| dotenv | Environment variables |
| MongoDB | Database |
| Mongoose | MongoDB ODM |

## Run (from portfolio root)

```bash
npm install --prefix backend
npm run seed
npm run dev:backend
```

Or from this folder:

```bash
cd backend
npm install
npm run seed
npm run dev
```

API: `http://localhost:4000`  
Swagger docs: `http://localhost:4000/api-docs`

## Environment (`.env`)

```env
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

Admin user is created automatically on first server start (and by `npm run seed`).

## Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api-docs` | — | Swagger UI |
| GET | `/api/health` | — | Health check |
| POST | `/api/auth/login` | — | Admin login (returns JWT) |
| GET | `/api/auth/me` | Bearer | Current admin user |
| GET | `/api/profile` | — | Profile + skills |
| PUT | `/api/profile` | Bearer | Update profile |
| GET | `/api/projects` | — | List projects |
| POST/PUT/DELETE | `/api/projects` | Bearer | Manage projects |
| GET | `/api/hobbies` | — | List hobbies |
| POST/PUT/DELETE | `/api/hobbies` | Bearer | Manage hobbies |
| POST | `/api/contact` | — | Send a message |
| GET | `/api/contact` | Bearer | List messages |
