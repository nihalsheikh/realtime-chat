<!-- Banner placeholder -->
<p align="center">
  <!-- Add your banner image here -->
  <img src="public/github-header-banner.png" alt="Realtime Chat App Banner" />
</p>

<h1 align="center">Realtime Chat</h1>

<p align="center">v
  A private, self-destructing realtime chat application built with Next.js and TypeScript.
</p>

---

## Tech Stack

<p align="center">

  <!-- Core -->
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-1F4E8C?style=flat-square&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8" />
  <img src="https://img.shields.io/badge/TanStack_React_Query-202020?style=flat-square&logo=reactquery&logoColor=FF4154" />

<br />

  <!-- Runtime / Backend -->
  <img src="https://img.shields.io/badge/Bun-151515?style=flat-square&logo=bun&logoColor=FFFFFF" />
   <img src="https://img.shields.io/badge/Zod-024059?style=flat-square&logo=zod&logoColor=white" />
   <img src="https://img.shields.io/badge/Upstash_Redis-004939?style=flat-square&logo=redis&logoColor=white" />
  <img src="https://img.shields.io/badge/Elysia-222222?style=flat-square" />

<br />

  <!-- Data / Realtime / Utils -->

  <img src="https://img.shields.io/badge/nanoid-202020?style=flat-square" />
  <img src="https://img.shields.io/badge/date--fns-023047?style=flat-square" />

</p>

---

## Features

-   Realtime messaging using Upstash Realtime channels.
-   Persistent message storage with Upstash Redis.
-   Type‑safe APIs with Elysia, Elysia/eden, TypeScript, and Zod.
-   Optimistic UI updates and caching via TanStack React Query.
-   Responsive UI styled with Tailwind CSS.
-   Human‑friendly timestamps using date‑fns.
-   Collision‑resistant ids generated with nanoid.
-   Fast dev experience powered by Bun.

---

## Architecture Overview

**Frontend**

-   Next.js (App Router) with TypeScript.
-   Tailwind CSS for styling and layout.
-   TanStack React Query for data fetching, caching, and background updates.

**Backend / API**

-   Elysia for defining HTTP endpoints and business logic.
-   Elysia/eden for a fully type‑safe client consumed by the frontend.

**Data & Realtime**

-   Upstash Redis as the primary data store for messages and conversations.
-   Upstash Realtime for pub/sub based realtime communication.

**Shared Utilities**

-   Zod for schema validation and shared types.
-   nanoid for id generation.
-   date‑fns for date/time formatting.

---

### Prerequisites

-   Bun installed.
-   Upstash Redis and Upstash Realtime instances.
-   Node.js‑compatible environment (for Next.js tooling).

## Project Structure

├── public/ # Static assets
├── src/
│ ├── app/ # Next.js routes / UI
│ │ ├── api/ # Elysia server, routes, eden setup
│ │ ├── room/ # Dynamically created app rooms for every unique chat room
│ │ ├── layout.tsx/ # App layout
│ │ └── page.tsx/ # Home page
│ ├── lib/ # Zod schemas, helpers (nanoid, date‑fns, etc.)
│ ├── hooks/ # React Query hooks and related logic
│ ├── constants/ # Constant values used across the app
│ └── components/ # Reusable UI components
├── proxy.ts # Middleware
├── .env # Environment Variables
├── package.json
└── README.md
