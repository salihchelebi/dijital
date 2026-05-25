import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";

export const sellerRouter = router({
  getProfile: protectedProcedure.query(async ({ ctx: _ctx }) => {
    return null;
  }),

  getStats: protectedProcedure.query(async ({ ctx: _ctx }) => {
    return { totalSales: 0, totalRevenue: 0, avgRating: 0, pendingOrders: 0 };
  }),

  listOrders: protectedProcedure
    .input(z.object({
      status: z.string().optional(),
      page: z.number().default(1),
    }).optional())
    .query(async ({ ctx: _ctx }) => {
      return { items: [], total: 0 };
    }),

  updateStore: protectedProcedure
    .input(z.object({
      storeName: z.string().optional(),
      description: z.string().optional(),
      avatarUrl: z.string().optional(),
    }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true };
    }),

  requestWithdraw: protectedProcedure
    .input(z.object({ amount: z.number().positive(), iban: z.string(), accountHolder: z.string() }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true };
    }),
});
