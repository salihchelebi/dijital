import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";

export const messageRouter = router({
  listConversations: protectedProcedure.query(async ({ ctx: _ctx }) => {
    return [];
  }),

  getConversation: protectedProcedure
    .input(z.object({ id: z.number(), page: z.number().default(1) }))
    .query(async ({ input: _input, ctx: _ctx }) => {
      return { messages: [], total: 0 };
    }),

  send: protectedProcedure
    .input(z.object({
      conversationId: z.number().optional(),
      sellerId: z.number().optional(),
      message: z.string().min(1),
    }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true };
    }),

  markRead: protectedProcedure
    .input(z.object({ conversationId: z.number() }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true };
    }),

  unreadCount: protectedProcedure.query(async ({ ctx: _ctx }) => {
    return { count: 0 };
  }),

  listNotifications: protectedProcedure
    .input(z.object({ page: z.number().default(1) }).optional())
    .query(async ({ ctx: _ctx }) => {
      return { items: [], total: 0 };
    }),

  markNotificationRead: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true };
    }),
});
