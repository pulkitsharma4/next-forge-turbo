# Mini Event Manager – PyCray Assignment

A small **client-only** Event Manager inside the **Next-Forge Turbo** monorepo.

- **Route:** `/events`
- **App location:** `apps/events-app`
- **Stack:** Next.js (App Router) · TypeScript · TailwindCSS
- **State:** `useState`
- **Persistence (Bonus):** `localStorage`
- **No database or API routes**

---

## Prerequisites
- **Node.js**: v20+
- **pnpm**: v10+ (install if needed: `npm install -g pnpm`)

---

## How to run

From the **repo root**:

```bash
pnpm install
pnpm --filter events-app dev
```

## Path of the page
`apps/events-app/src/app/events/page.tsx`

## Features
- Add event with Name (required), Date (required), Description (optional)

- Events are displayed as responsive cards (name left, date right)

- Delete button per event

- Persisted to localStorage → events survive refresh

- Search box to filter by name or description

- Clean, mobile-friendly Tailwind UI

## Notes/Assumptions

- This assignment is implemented as a separate app: apps/events-app.
(This avoids unrelated template services like CMS/docs.)

- The app is client-side only as required — no API routes and no database.

- No environment variables are required for events-app.

- Data is stored under the key events_v1 in the browser’s localStorage.

- Built and tested on Node 20 + pnpm 10 on Windows; should work the same on macOS/Linux.

- If the monorepo root pnpm dev attempts to run extra apps you don’t need, `use pnpm --filter events-app dev` to run only this app.

- Dates are displayed using the browser’s locale via toLocaleDateString().
## Key files (for reviewers)
- `apps/events-app/src/app/events/page.tsx` – loads/saves events from localStorage, search & listing

- `apps/events-app/src/components/EventForm.tsx` – form UI and validation

- `apps/events-app/src/components/EventCards.tsx` – card UI for each event

## Screenshots

![Events Page 1](apps/events-app/public/events-1.png)
![Events Page 2](apps/events-app/public/events-2.png)
