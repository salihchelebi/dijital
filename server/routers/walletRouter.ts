import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";

export const walletRouter = router({
  get: protectedProcedure.query(async ({ ctx: _ctx }) => {
    return { balance: 0, withdrawableBalance: 0, currency: 'TRY' };
  }),

  deposit: protectedProcedure
    .input(z.object({ amount: z.number().positive(), method: z.enum(["credit_card", "bank_transfer"]) }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true, message: "Yükleme talebi alındı" };
    }),

  withdraw: protectedProcedure
    .input(z.object({ amount: z.number().positive(), iban: z.string(), accountHolder: z.string() }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true, message: "Çekim talebi alındı" };
    }),

  transactions: protectedProcedure
    .input(z.object({ page: z.number().int().min(1).default(1), limit: z.number().int().max(50).default(20) }).optional())
    .query(async ({ ctx: _ctx }) => {
      return { items: [], total: 0 };
    }),
});
