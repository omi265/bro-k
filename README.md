# bro-k 💸

A minimal, self-hosted personal finance tracker with a sleek purple, black, and white aesthetic.

## Features
- **Dashboard Overview:** Track your total balance, monthly spending, and net worth at a glance.
- **Envelope Budgeting:** "Buckets" to manage your monthly allocations.
- **Transaction Tracking:** Quickly add and categorize transactions with automatic balance updates.
- **Modern UI:** Built with Next.js, Tailwind CSS (v4), and Framer Motion for a high-end feel.

## Tech Stack
- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS.
- **Database:** PostgreSQL (v16).
- **ORM:** Prisma (v7) with driver adapters.
- **Deployment:** Docker & Docker Compose.

## Getting Started

### 1. Prerequisites
- Docker and Docker Compose installed.
- Node.js (v18+) and npm installed.

### 2. Setup
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the database:
   ```bash
   docker-compose up -d
   ```
4. Run migrations and seed data:
   ```bash
   npx prisma migrate dev --name init
   npx prisma db seed
   ```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see your dashboard.

## Configuration
- Database is running on port `5499` to avoid common conflicts.
- Colors and theme can be customized in `src/app/globals.css`.
