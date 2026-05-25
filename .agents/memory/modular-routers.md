---
name: Modular router structure
description: server/routers.ts is a thin combiner; domain routers live in server/routers/*.ts
---

## Rule
`server/routers.ts` only imports and combines. All logic lives in `server/routers/<domain>Router.ts`.

Domains: authRouter, cartRouter, productRouter, categoryRouter, walletRouter, orderRouter, supportRouter, messageRouter, searchRouter, sellerRouter, adminRouter.

**Why:** Single-file routers become unmaintainable at scale. Each domain router owns its own procedures and can be extended independently.

**How to apply:** When adding new endpoints, find the relevant `server/routers/<domain>Router.ts` file and add there. Never add procedures directly to `server/routers.ts`.
