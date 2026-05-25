import { router, publicProcedure, adminProcedure } from "../_core/trpc";
import { z } from "zod";
import {
  getCategories, getAllCategoriesWithSubs,
  createCategory, updateCategory, deleteCategory, toggleCategoryActive,
  createSubCategory, deleteSubCategory, toggleSubCategoryActive,
  getCategoryFilters, getAllCategoryFilters, createCategoryFilter, updateCategoryFilter, deleteCategoryFilter, toggleCategoryFilterActive,
} from "../db";

const SEED_CATEGORIES = [
  { id: 1, name: 'Oyun Para Birimleri', slug: 'oyun-para',        icon: '🪙', isActive: true, sortOrder: 1, createdAt: new Date() },
  { id: 2, name: 'Hediye Kartları',     slug: 'hediye-kartlari',  icon: '🎁', isActive: true, sortOrder: 2, createdAt: new Date() },
  { id: 3, name: 'Abonelikler',         slug: 'abonelikler',      icon: '📺', isActive: true, sortOrder: 3, createdAt: new Date() },
  { id: 4, name: 'Yazılım Lisansları',  slug: 'yazilim-lisanslari', icon: '💻', isActive: true, sortOrder: 4, createdAt: new Date() },
  { id: 5, name: 'Oyun İtemleri',       slug: 'oyun-itemleri',    icon: '🎮', isActive: true, sortOrder: 5, createdAt: new Date() },
  { id: 6, name: 'Sosyal Medya',        slug: 'sosyal-medya',     icon: '📱', isActive: true, sortOrder: 6, createdAt: new Date() },
  { id: 7, name: 'Dijital Hizmetler',   slug: 'dijital-hizmetler', icon: '⚡', isActive: true, sortOrder: 7, createdAt: new Date() },
];

export const categoryRouter = router({
  list: publicProcedure.query(async () => {
    const cats = await getCategories();
    if (cats.length > 0) return cats;
    return SEED_CATEGORIES.filter(c => c.isActive);
  }),

  listAll: adminProcedure.query(async () => {
    const cats = await getAllCategoriesWithSubs();
    if (cats.length > 0) return cats;
    return SEED_CATEGORIES.map(c => ({ ...c, subCategories: [] }));
  }),



  filters: publicProcedure
    .input(z.object({ categoryId: z.number().optional(), subCategoryId: z.number().optional() }).optional())
    .query(async ({ input }) => {
      return await getCategoryFilters(input?.categoryId, input?.subCategoryId);
    }),

  listFilters: adminProcedure.query(async () => {
    return await getAllCategoryFilters();
  }),

  createFilter: adminProcedure
    .input(z.object({
      categoryId: z.number(),
      subCategoryId: z.number().nullable().optional(),
      key: z.string().min(1),
      label: z.string().min(1),
      type: z.enum(['select', 'multiselect', 'range', 'boolean', 'text']).default('select'),
      isMultiple: z.boolean().default(false),
      isRequired: z.boolean().default(false),
      options: z.string().nullable().optional(),
      sortOrder: z.number().default(0),
    }))
    .mutation(async ({ input }) => {
      await createCategoryFilter(input);
      return { success: true };
    }),

  updateFilter: adminProcedure
    .input(z.object({
      id: z.number(),
      categoryId: z.number().optional(),
      subCategoryId: z.number().nullable().optional(),
      key: z.string().optional(),
      label: z.string().optional(),
      type: z.enum(['select', 'multiselect', 'range', 'boolean', 'text']).optional(),
      isMultiple: z.boolean().optional(),
      isRequired: z.boolean().optional(),
      options: z.string().nullable().optional(),
      sortOrder: z.number().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      await updateCategoryFilter(id, data);
      return { success: true };
    }),

  deleteFilter: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await deleteCategoryFilter(input.id);
      return { success: true };
    }),

  toggleFilter: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await toggleCategoryFilterActive(input.id);
      return { success: true };
    }),

  create: adminProcedure
    .input(z.object({
      name: z.string().min(1),
      slug: z.string().min(1),
      icon: z.string().default('📁'),
      sortOrder: z.number().default(0),
    }))
    .mutation(async ({ input }) => {
      await createCategory(input.name, input.slug, input.icon, input.sortOrder);
      return { success: true };
    }),

  update: adminProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().optional(),
      slug: z.string().optional(),
      icon: z.string().optional(),
      sortOrder: z.number().optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      await updateCategory(id, data);
      return { success: true };
    }),

  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await deleteCategory(input.id);
      return { success: true };
    }),

  toggle: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await toggleCategoryActive(input.id);
      return { success: true };
    }),

  addSub: adminProcedure
    .input(z.object({
      categoryId: z.number(),
      name: z.string().min(1),
      slug: z.string().min(1),
    }))
    .mutation(async ({ input }) => {
      await createSubCategory(input.categoryId, input.name, input.slug);
      return { success: true };
    }),

  deleteSub: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await deleteSubCategory(input.id);
      return { success: true };
    }),

  toggleSub: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await toggleSubCategoryActive(input.id);
      return { success: true };
    }),
});
