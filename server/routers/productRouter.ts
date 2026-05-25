import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { createProduct, getSellerProducts, getProductById, listProducts } from "../db";

export const productRouter = router({
  create: protectedProcedure
    .input(z.object({
      name: z.string().min(1),
      description: z.string(),
      category: z.string(),
      price: z.number().positive(),
      stock: z.number().int().nonnegative(),
      deliveryType: z.enum(["auto", "manual"]),
    }))
    .mutation(async ({ input, ctx }) => {
      if (ctx.user.role !== "seller") throw new Error("Only sellers can create products");
      const result = await createProduct(
        ctx.user.id, input.name, input.description,
        input.category, input.price, input.stock, input.deliveryType,
      );
      return { success: !!result, message: "Product created successfully" };
    }),

  getSellerProducts: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.user.role !== "seller") throw new Error("Only sellers can view their products");
    return await getSellerProducts(ctx.user.id);
  }),

  getById: publicProcedure
    .input(z.object({ productId: z.number() }))
    .query(async ({ input }) => {
      return await getProductById(input.productId);
    }),

  list: publicProcedure
    .input(z.object({
      categoryId: z.number().optional(),
      subCategoryId: z.number().optional(),
      search: z.string().optional(),
      minPrice: z.number().optional(),
      maxPrice: z.number().optional(),
      sort: z.enum(["newest", "price_asc", "price_desc", "popular"]).default("newest"),
      page: z.number().int().min(1).default(1),
      limit: z.number().int().min(1).max(50).default(15),
    }).optional())
    .query(async ({ input }) => {
      return await listProducts(input);
    }),
});
