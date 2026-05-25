import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";

export const orderRouter = router({
  list: protectedProcedure
    .input(z.object({
      status: z.enum(["pending", "processing", "completed", "cancelled", "disputed"]).optional(),
      page: z.number().int().min(1).default(1),
      limit: z.number().int().max(50).default(20),
    }).optional())
    .query(async ({ ctx: _ctx }) => {
      return { items: [], total: 0 };
    }),

  getById: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input: _input, ctx: _ctx }) => {
      return null;
    }),

  create: protectedProcedure
    .input(z.object({
      productId: z.number(),
      quantity: z.number().int().min(1).default(1),
      paymentMethod: z.enum(["wallet", "credit_card", "bank_transfer"]),
      couponCode: z.string().optional(),
    }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true, orderId: null };
    }),

  confirm: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true };
    }),

  cancel: protectedProcedure
    .input(z.object({ id: z.number(), reason: z.string() }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true };
    }),
});
