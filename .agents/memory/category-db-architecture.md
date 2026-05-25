---
name: Category DB architecture
description: How the database-driven category system is structured across the stack.
---

## Schema
`drizzle/schema.ts` — `categories`, `subCategories`, `categoryFilters` tables.

## DB layer (`server/db.ts`)
Functions: `getCategories`, `getAllCategoriesWithSubs`, `createCategory`, `updateCategory`, `deleteCategory`, `toggleCategoryActive`, `createSubCategory`, `deleteSubCategory`, `toggleSubCategoryActive`. All wrapped in try/catch returning [] on failure.

## tRPC router (`server/routers.ts`)
- `categories.list` — public, returns active categories; falls back to SEED_CATEGORIES when DB returns []
- `categories.listAll` — adminProcedure, returns all categories with subCategories array attached
- `categories.create/update/delete/toggle/addSub/deleteSub/toggleSub` — adminProcedure mutations

## Client usage
- `Home.tsx` — `trpc.categories.list.useQuery()` inside component; maps with `CATEGORY_ENRICHMENT` dict; falls back to `FALLBACK_HOME_CATEGORIES`
- `Categories.tsx` — `trpc.categories.list.useQuery()` for tab bar; falls back to `SEED_CATEGORIES`
- `SellerAddProduct.tsx` — `trpc.categories.list.useQuery()` for dropdown; falls back to `FALLBACK_CATEGORIES`
- `admin/CategorySection.tsx` — `trpc.categories.listAll.useQuery()` + full mutation set; uses `trpc.useUtils()` for cache invalidation after mutations

## CSS grid
`index.css` `.cat-product-grid`: 5 cols desktop, 3 cols ≤1200px, 2 cols ≤768px, 1 col ≤480px.
