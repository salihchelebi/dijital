import { router, adminProcedure } from "../_core/trpc";
import { z } from "zod";

export const adminRouter = router({
  dashboard: adminProcedure.query(async () => {
    return {
      totalUsers: 0, totalSellers: 0, totalProducts: 0, totalOrders: 0,
      totalRevenue: 0, pendingDisputes: 0, openTickets: 0,
    };
  }),

  listUsers: adminProcedure
    .input(z.object({ search: z.string().optional(), role: z.string().optional(), page: z.number().default(1) }).optional())
    .query(async () => {
      return { items: [], total: 0 };
    }),

  banUser: adminProcedure
    .input(z.object({ id: z.number(), reason: z.string() }))
    .mutation(async ({ input: _input }) => {
      return { success: true };
    }),

  listProducts: adminProcedure
    .input(z.object({ status: z.string().optional(), search: z.string().optional(), page: z.number().default(1) }).optional())
    .query(async () => {
      return { items: [], total: 0 };
    }),

  suspendProduct: adminProcedure
    .input(z.object({ id: z.number(), reason: z.string() }))
    .mutation(async ({ input: _input }) => {
      return { success: true };
    }),

  listOrders: adminProcedure
    .input(z.object({ status: z.string().optional(), page: z.number().default(1) }).optional())
    .query(async () => {
      return { items: [], total: 0 };
    }),

  listDisputes: adminProcedure
    .input(z.object({ status: z.string().optional(), page: z.number().default(1) }).optional())
    .query(async () => {
      return { items: [], total: 0 };
    }),

  resolveDispute: adminProcedure
    .input(z.object({ id: z.number(), decision: z.string(), winner: z.enum(["buyer", "seller"]) }))
    .mutation(async ({ input: _input }) => {
      return { success: true };
    }),

  listPayments: adminProcedure
    .input(z.object({ status: z.string().optional(), page: z.number().default(1) }).optional())
    .query(async () => {
      return { items: [], total: 0 };
    }),

  siteSettings: adminProcedure.query(async () => {
    return [];
  }),

  updateSetting: adminProcedure
    .input(z.object({ key: z.string(), value: z.string() }))
    .mutation(async ({ input: _input }) => {
      return { success: true };
    }),

  listLogs: adminProcedure
    .input(z.object({ page: z.number().default(1) }).optional())
    .query(async () => {
      return { items: [], total: 0 };
    }),
});
