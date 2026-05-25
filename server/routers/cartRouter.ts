import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getCartItems, addToCart, removeFromCart, updateCartQuantity, clearCart } from "../db";

export const cartRouter = router({
  get: publicProcedure.query(async ({ ctx }) => {
    if (!ctx.user) return [];
    const items = await getCartItems(ctx.user.id);
    return items.map(item => ({
      ...item,
      productPrice: parseFloat(item.productPrice as unknown as string),
    }));
  }),

  add: protectedProcedure
    .input(z.object({
      productKey: z.string(),
      productName: z.string(),
      productImage: z.string().optional().default(''),
      productPrice: z.number().positive(),
    }))
    .mutation(async ({ input, ctx }) => {
      const result = await addToCart(
        ctx.user.id,
        input.productKey,
        input.productName,
        input.productImage,
        input.productPrice,
      );
      return { success: true, item: result };
    }),

  remove: protectedProcedure
    .input(z.object({ productKey: z.string() }))
    .mutation(async ({ input, ctx }) => {
      await removeFromCart(ctx.user.id, input.productKey);
      return { success: true };
    }),

  updateQty: protectedProcedure
    .input(z.object({ productKey: z.string(), quantity: z.number().int().min(0) }))
    .mutation(async ({ input, ctx }) => {
      await updateCartQuantity(ctx.user.id, input.productKey, input.quantity);
      return { success: true };
    }),

  clear: protectedProcedure.mutation(async ({ ctx }) => {
    await clearCart(ctx.user.id);
    return { success: true };
  }),
});
