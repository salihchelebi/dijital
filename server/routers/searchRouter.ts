import { router, publicProcedure } from "../_core/trpc";
import { z } from "zod";

export const searchRouter = router({
  search: publicProcedure
    .input(z.object({
      q: z.string().min(1),
      categoryId: z.number().optional(),
      minPrice: z.number().optional(),
      maxPrice: z.number().optional(),
      sort: z.enum(["newest", "price_asc", "price_desc", "popular"]).default("newest"),
      page: z.number().int().min(1).default(1),
      limit: z.number().int().max(50).default(20),
    }))
    .query(async ({ input: _input }) => {
      return { items: [], total: 0, suggestions: [] };
    }),

  autocomplete: publicProcedure
    .input(z.object({ q: z.string().min(1), limit: z.number().int().max(10).default(8) }))
    .query(async ({ input: _input }) => {
      return { suggestions: [] };
    }),

  trending: publicProcedure.query(async () => {
    return ['Valorant VP', 'Steam Cüzdan', 'Netflix', 'PUBG UC', 'Spotify Premium'];
  }),
});
