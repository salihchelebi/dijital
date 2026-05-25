---
name: DB graceful fallback pattern
description: How to prevent 500 errors when DB tables don't exist yet in this project.
---

## Rule
Every Drizzle query in `server/db.ts` must be wrapped in `try/catch` that returns `[]` or `null` on failure — not just the `if (!db) return []` guard.

**Why:** The MySQL connection is established (DATABASE_URL set) but schema migrations haven't been run yet, so tables don't exist. The query succeeds at the connection level but throws a SQL error. Without try/catch, tRPC returns 500 to the client and crashes React via ErrorBoundary.

**How to apply:** Any new DB function in `server/db.ts` must follow this pattern:
```ts
export async function getXxx() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select()...;
  } catch {
    return [];
  }
}
```
The tRPC router layer then checks if the result is empty and falls back to SEED_* constants.
