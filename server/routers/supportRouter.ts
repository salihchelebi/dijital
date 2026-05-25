import { router, protectedProcedure, adminProcedure } from "../_core/trpc";
import { z } from "zod";

export const supportRouter = router({
  createTicket: protectedProcedure
    .input(z.object({
      subject: z.string().min(3),
      message: z.string().min(10),
      orderId: z.number().optional(),
      priority: z.enum(["low", "normal", "high", "urgent"]).default("normal"),
    }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true, ticketId: null };
    }),

  listTickets: protectedProcedure
    .input(z.object({ status: z.string().optional(), page: z.number().default(1) }).optional())
    .query(async ({ ctx: _ctx }) => {
      return { items: [], total: 0 };
    }),

  getTicket: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input: _input, ctx: _ctx }) => {
      return null;
    }),

  replyTicket: protectedProcedure
    .input(z.object({ ticketId: z.number(), message: z.string().min(1) }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true };
    }),

  adminListTickets: adminProcedure
    .input(z.object({ status: z.string().optional(), priority: z.string().optional(), page: z.number().default(1) }).optional())
    .query(async () => {
      return { items: [], total: 0 };
    }),

  adminUpdateTicket: adminProcedure
    .input(z.object({ id: z.number(), status: z.string(), note: z.string().optional() }))
    .mutation(async ({ input: _input }) => {
      return { success: true };
    }),

  openDispute: protectedProcedure
    .input(z.object({
      orderId: z.number(),
      reason: z.string().min(3),
      description: z.string().min(10),
    }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true, disputeId: null };
    }),
});
