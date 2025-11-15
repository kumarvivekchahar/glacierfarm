## Minimal MERN Monorepo (Plain JavaScript)

A tiny, easy-to-understand MERN monorepo using npm workspaces. Plain JavaScript only — no TypeScript or heavy tooling.

### What's inside
- `packages/server`: Express + Mongoose REST API under `/api/items`
- `packages/client`: React app (Vite, JS)
- `packages/shared`: Small shared JS helpers (API base URL, date formatter, validators)
- `docker-compose.yml`: Starts MongoDB and the server

### Requirements addressed
- Plain JS (ES modules)
- Minimal dependencies
- REST: GET/POST/PUT/DELETE on `/api/items`
- Shared helpers imported by both server and client
- Dev scripts from root
- Tests: server (Jest + supertest + in-memory Mongo), client (Vitest)

---

## Quickstart

1) Install

```bash
npm install
```

2) Start services (MongoDB + Server) via Docker

```bash
docker-compose up --build
```

Server runs on `http://localhost:3000`, Mongo on `localhost:27017`.

3) In another terminal, run client

```bash
npm run dev --workspace=@app/client
```

Client runs on `http://localhost:5173` and talks to the API at `http://localhost:3000/api`.

4) Run everything from root with one command (uses `concurrently`)

```bash
npm run dev
```

5) Tests

```bash
npm test
```

---

## Environment
Copy `.env.example` files as needed:
- `packages/server/.env.example` → `packages/server/.env` (optional for local non-docker dev)
- `packages/client/.env.example` → `packages/client/.env` (optional)

Defaults used in code:
- `MONGO_URI`: `mongodb://localhost:27017/mern_minimal`
- `PORT`: `3000`
- `CLIENT_ORIGIN`: `http://localhost:5173`
- `API_BASE`: `http://localhost:3000/api`

---

## API Contract (Items)

- `GET /api/items` → list all items
- `GET /api/items/:id` → get one item
- `POST /api/items` → create item
  - body: `{ "name": "string", "description": "string" }`
- `PUT /api/items/:id` → update item
  - body: `{ "name": "string", "description": "string" }`
- `DELETE /api/items/:id` → delete item

### Example curl

```bash
# List
curl http://localhost:3000/api/items

# Create
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Item A","description":"First item"}'

# Get one
curl http://localhost:3000/api/items/<id>

# Update
curl -X PUT http://localhost:3000/api/items/<id> \
  -H "Content-Type: application/json" \
  -d '{"name":"Item A+","description":"Updated"}'

# Delete
curl -X DELETE http://localhost:3000/api/items/<id>
```

---

## File Tree

```text
.
├─ package.json
├─ docker-compose.yml
├─ README.md
└─ packages
   ├─ server
   │  ├─ package.json
   │  ├─ Dockerfile
   │  ├─ .env.example
   │  ├─ scripts
   │  │  └─ seed.js
   │  ├─ src
   │  │  ├─ index.js
   │  │  ├─ app.js
   │  │  ├─ utils
   │  │  │  └─ db.js
   │  │  ├─ models
   │  │  │  └─ item.js
   │  │  ├─ routes
   │  │  │  └─ items.js
   │  │  └─ controllers
   │  │     └─ itemController.js
   │  └─ tests
   │     └─ items.test.js
   ├─ client
   │  ├─ package.json
   │  ├─ index.html
   │  ├─ .env.example
   │  ├─ src
   │  │  ├─ main.jsx
   │  │  ├─ App.jsx
   │  │  ├─ api.js
   │  │  ├─ styles.css
   │  │  └─ pages
   │  │     ├─ ItemsList.jsx
   │  │     ├─ CreateItem.jsx
   │  │     └─ ItemDetail.jsx
   │  └─ tests
   │     └─ App.test.js
   └─ shared
      ├─ package.json
      └─ index.js
```

---

## Notes
- Keep it small and replaceable: short files, minimal deps.
- CORS enabled for `http://localhost:5173` in dev.
- Server tests use `mongodb-memory-server` (no external DB needed).
- Client uses fetch (no axios).










