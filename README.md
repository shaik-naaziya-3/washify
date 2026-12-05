# WASHIFY — Luxury Garment & Laundry Atelier

A luxury online laundry and garment-care web platform built with **Next.js**, **React**, **Tailwind CSS**, **Framer Motion**, **GSAP + ScrollTrigger**, **Three.js**, **Node.js + Express**, and **PostgreSQL**, featuring a deep navy, pure white, and electric blue visual system.

---

## Project Structure

```text
washify/
├── package.json     # Root VS Code workflow runner (concurrently)
├── scripts/dev.js   # Unified dev orchestrator & automatic browser launcher
├── frontend/        # Next.js web application (http://localhost:3000)
└── server/          # Node.js + Express + PostgreSQL API (http://localhost:4000)
```

---

## Running Everything from VS Code

### 1. First-Time Installation
Open the **washify** root folder in VS Code, open the integrated terminal (`Ctrl + \``), and install dependencies:

```bash
npm run install:all
```

*(Or install individually in `washify/`, `washify/server`, and `washify/frontend`.)*

### 2. Start Both Frontend & Backend
Run a single command from the `washify/` root:

```bash
npm run dev
```

What this does automatically:
- Starts the **Express Backend API** (`[API]`) on `http://localhost:4000`
- Starts the **Next.js Frontend** (`[WEB]`) on `http://localhost:3000`
- Streams both `[API]` and `[WEB]` logs side by side in the VS Code integrated terminal
- Waits until both servers are healthy, then opens `http://localhost:3000` in your default browser

> **Tip:** To start both servers without auto-opening a browser tab, run `npm run dev -- --no-open`. You can also launch this from VS Code via **Terminal → Run Build Task** (`WASHIFY: Start Full Stack`).

### 3. Stop the Application
In the VS Code integrated terminal where `npm run dev` is running, press **`Ctrl + C`** once. Both the frontend and backend processes will shut down cleanly together.

---

## PostgreSQL & Environment Configuration

- **Backend (`server/.env`)**: Copy `server/.env.example` to `server/.env` and set `DATABASE_URL` when connecting to PostgreSQL, then run `npm --prefix server run db:init`. When `DATABASE_URL` is unset, the Express server runs automatically with a resilient in-memory store pre-seeded with services, testimonials, and sample booking `WSH-8492`.
- **Frontend (`frontend/.env.local`)**: Optional `NEXT_PUBLIC_API_URL=http://localhost:4000/api` and optional `NEXT_PUBLIC_ENABLE_HERO_VIDEO=true` to toggle the hero background video integration.
