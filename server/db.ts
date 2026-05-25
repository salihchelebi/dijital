import { eq, and, asc, desc, like, or, gte, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, emailVerifications, products, productCodes, orders, cartItems, categories, subCategories, categoryFilters } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) { console.warn("[Database] Cannot upsert user: database not available"); return; }

  try {
    const values: any = { openId: user.openId, isEmailVerified: user.isEmailVerified ?? false };
    const updateSet: Record<string, unknown> = {};
    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];
    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };
    textFields.forEach(assignNullable);
    if (user.lastSignedIn !== undefined) { values.lastSignedIn = user.lastSignedIn; updateSet.lastSignedIn = user.lastSignedIn; }
    if (user.role !== undefined) { values.role = user.role; updateSet.role = user.role; }
    else if (user.openId === ENV.ownerOpenId) { values.role = 'admin'; updateSet.role = 'admin'; }
    else { values.role = 'buyer'; }
    if (!values.lastSignedIn) values.lastSignedIn = new Date();
    if (Object.keys(updateSet).length === 0) updateSet.lastSignedIn = new Date();
    await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) { console.warn("[Database] Cannot get user: database not available"); return undefined; }
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Email verification
export async function createEmailVerification(userId: number, email: string, code: string) {
  const db = await getDb();
  if (!db) return null;
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
  return await db.insert(emailVerifications).values({ userId, email, code, expiresAt });
}

export async function verifyEmailCode(userId: number, code: string) {
  const db = await getDb();
  if (!db) return false;
  const verification = await db.select().from(emailVerifications).where(eq(emailVerifications.userId, userId)).limit(1);
  if (!verification.length) return false;
  const v = verification[0];
  if (v.code !== code || v.isUsed || new Date() > v.expiresAt) return false;
  await db.update(emailVerifications).set({ isUsed: true }).where(eq(emailVerifications.id, v.id));
  await db.update(users).set({ isEmailVerified: true }).where(eq(users.id, userId));
  return true;
}

// Products
export async function createProduct(sellerId: number, name: string, description: string, category: string, price: number, stock: number, deliveryType: 'auto' | 'manual') {
  const db = await getDb();
  if (!db) return null;
  return await db.insert(products).values({ sellerId, name, description, category, price: price.toString(), stock, deliveryType });
}

export async function getSellerProducts(sellerId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(products).where(eq(products.sellerId, sellerId));
}



export async function listProducts(input?: {
  categoryId?: number;
  subCategoryId?: number;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'newest' | 'price_asc' | 'price_desc' | 'popular';
  page?: number;
  limit?: number;
}) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  try {
    const page = Math.max(1, input?.page ?? 1);
    const limit = Math.min(Math.max(1, input?.limit ?? 15), 50);
    const conditions: any[] = [eq(products.isActive, true)];
    if (input?.categoryId) conditions.push(eq(products.categoryId, input.categoryId));
    if (input?.subCategoryId) conditions.push(eq(products.subCategoryId, input.subCategoryId));
    if (typeof input?.minPrice === 'number') conditions.push(gte(products.price, input.minPrice.toString() as any));
    if (typeof input?.maxPrice === 'number') conditions.push(lte(products.price, input.maxPrice.toString() as any));
    if (input?.search?.trim()) {
      const term = `%${input.search.trim()}%`;
      const searchCondition = or(like(products.name, term), like(products.description, term));
      if (searchCondition) conditions.push(searchCondition);
    }

    let query: any = db.select().from(products).where(and(...conditions));
    if (input?.sort === 'price_asc') query = query.orderBy(asc(products.price));
    else if (input?.sort === 'price_desc') query = query.orderBy(desc(products.price));
    else if (input?.sort === 'popular') query = query.orderBy(desc(products.salesCount), desc(products.viewCount));
    else query = query.orderBy(desc(products.id));

    const items = await query.limit(limit).offset((page - 1) * limit);
    return { items, total: items.length };
  } catch {
    return { items: [], total: 0 };
  }
}

export async function getProductById(productId: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(products).where(eq(products.id, productId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

// ─── CART ───────────────────────────────────────────────────────────────────

export async function getCartItems(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(cartItems).where(eq(cartItems.userId, userId));
}

export async function addToCart(userId: number, productKey: string, productName: string, productImage: string, productPrice: number) {
  const db = await getDb();
  if (!db) return null;

  const existing = await db.select().from(cartItems)
    .where(and(eq(cartItems.userId, userId), eq(cartItems.productKey, productKey))).limit(1);

  if (existing.length > 0) {
    await db.update(cartItems)
      .set({ quantity: existing[0].quantity + 1, updatedAt: new Date() })
      .where(eq(cartItems.id, existing[0].id));
    return { ...existing[0], quantity: existing[0].quantity + 1 };
  }

  await db.insert(cartItems).values({
    userId, productKey, productName,
    productImage: productImage || null,
    productPrice: productPrice.toString() as any,
    quantity: 1,
  });
  return { userId, productKey, productName, productPrice, quantity: 1 };
}

export async function removeFromCart(userId: number, productKey: string) {
  const db = await getDb();
  if (!db) return false;
  await db.delete(cartItems).where(and(eq(cartItems.userId, userId), eq(cartItems.productKey, productKey)));
  return true;
}

export async function updateCartQuantity(userId: number, productKey: string, quantity: number) {
  const db = await getDb();
  if (!db) return false;
  if (quantity <= 0) {
    await db.delete(cartItems).where(and(eq(cartItems.userId, userId), eq(cartItems.productKey, productKey)));
  } else {
    await db.update(cartItems).set({ quantity, updatedAt: new Date() })
      .where(and(eq(cartItems.userId, userId), eq(cartItems.productKey, productKey)));
  }
  return true;
}

export async function clearCart(userId: number) {
  const db = await getDb();
  if (!db) return false;
  await db.delete(cartItems).where(eq(cartItems.userId, userId));
  return true;
}

// ─── CATEGORIES ─────────────────────────────────────────────────────────────

export async function getCategories() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(categories)
      .where(eq(categories.isActive, true))
      .orderBy(asc(categories.sortOrder), asc(categories.id));
  } catch {
    return [];
  }
}

export async function getAllCategoriesWithSubs() {
  const db = await getDb();
  if (!db) return [];
  try {
    const cats = await db.select().from(categories)
      .orderBy(asc(categories.sortOrder), asc(categories.id));
    const allSubs = await db.select().from(subCategories)
      .orderBy(asc(subCategories.sortOrder), asc(subCategories.id));
    return cats.map(cat => ({
      ...cat,
      subCategories: allSubs.filter(s => s.categoryId === cat.id),
    }));
  } catch {
    return [];
  }
}

export async function createCategory(name: string, slug: string, icon: string, sortOrder = 0) {
  const db = await getDb();
  if (!db) return null;
  try {
    return await db.insert(categories).values({ name, slug, icon, sortOrder });
  } catch {
    return null;
  }
}

export async function updateCategory(id: number, data: { name?: string; slug?: string; icon?: string; sortOrder?: number }) {
  const db = await getDb();
  if (!db) return false;
  try {
    await db.update(categories).set(data).where(eq(categories.id, id));
    return true;
  } catch {
    return false;
  }
}

export async function deleteCategory(id: number) {
  const db = await getDb();
  if (!db) return false;
  try {
    await db.delete(subCategories).where(eq(subCategories.categoryId, id));
    await db.delete(categories).where(eq(categories.id, id));
    return true;
  } catch {
    return false;
  }
}

export async function toggleCategoryActive(id: number) {
  const db = await getDb();
  if (!db) return false;
  try {
    const [cat] = await db.select({ isActive: categories.isActive }).from(categories).where(eq(categories.id, id)).limit(1);
    if (!cat) return false;
    await db.update(categories).set({ isActive: !cat.isActive }).where(eq(categories.id, id));
    return true;
  } catch {
    return false;
  }
}

export async function createSubCategory(categoryId: number, name: string, slug: string) {
  const db = await getDb();
  if (!db) return null;
  try {
    return await db.insert(subCategories).values({ categoryId, name, slug });
  } catch {
    return null;
  }
}

export async function deleteSubCategory(id: number) {
  const db = await getDb();
  if (!db) return false;
  try {
    await db.delete(subCategories).where(eq(subCategories.id, id));
    return true;
  } catch {
    return false;
  }
}

export async function toggleSubCategoryActive(id: number) {
  const db = await getDb();
  if (!db) return false;
  try {
    const [sub] = await db.select({ isActive: subCategories.isActive }).from(subCategories).where(eq(subCategories.id, id)).limit(1);
    if (!sub) return false;
    await db.update(subCategories).set({ isActive: !sub.isActive }).where(eq(subCategories.id, id));
    return true;
  } catch {
    return false;
  }
}


// ─── CATEGORY FILTERS ───────────────────────────────────────────────────────

export async function getCategoryFilters(categoryId?: number, subCategoryId?: number) {
  const db = await getDb();
  if (!db) return [];
  try {
    const conditions: any[] = [eq(categoryFilters.isActive, true)];
    if (categoryId) conditions.push(eq(categoryFilters.categoryId, categoryId));
    if (subCategoryId) conditions.push(eq(categoryFilters.subCategoryId, subCategoryId));
    return await db.select().from(categoryFilters)
      .where(and(...conditions))
      .orderBy(asc(categoryFilters.sortOrder), asc(categoryFilters.id));
  } catch {
    return [];
  }
}

export async function getAllCategoryFilters() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(categoryFilters)
      .orderBy(asc(categoryFilters.categoryId), asc(categoryFilters.sortOrder), asc(categoryFilters.id));
  } catch {
    return [];
  }
}

export async function createCategoryFilter(data: {
  categoryId: number;
  subCategoryId?: number | null;
  key: string;
  label: string;
  type?: 'select' | 'multiselect' | 'range' | 'boolean' | 'text';
  isMultiple?: boolean;
  isRequired?: boolean;
  options?: string | null;
  sortOrder?: number;
}) {
  const db = await getDb();
  if (!db) return null;
  try {
    return await db.insert(categoryFilters).values({
      categoryId: data.categoryId,
      subCategoryId: data.subCategoryId ?? null,
      key: data.key,
      label: data.label,
      type: data.type ?? 'select',
      isMultiple: data.isMultiple ?? false,
      isRequired: data.isRequired ?? false,
      options: data.options ?? null,
      sortOrder: data.sortOrder ?? 0,
    });
  } catch {
    return null;
  }
}

export async function updateCategoryFilter(id: number, data: Partial<{
  categoryId: number;
  subCategoryId: number | null;
  key: string;
  label: string;
  type: 'select' | 'multiselect' | 'range' | 'boolean' | 'text';
  isMultiple: boolean;
  isRequired: boolean;
  options: string | null;
  sortOrder: number;
  isActive: boolean;
}>) {
  const db = await getDb();
  if (!db) return false;
  try {
    await db.update(categoryFilters).set(data).where(eq(categoryFilters.id, id));
    return true;
  } catch {
    return false;
  }
}

export async function deleteCategoryFilter(id: number) {
  const db = await getDb();
  if (!db) return false;
  try {
    await db.delete(categoryFilters).where(eq(categoryFilters.id, id));
    return true;
  } catch {
    return false;
  }
}

export async function toggleCategoryFilterActive(id: number) {
  const db = await getDb();
  if (!db) return false;
  try {
    const [filter] = await db.select({ isActive: categoryFilters.isActive }).from(categoryFilters).where(eq(categoryFilters.id, id)).limit(1);
    if (!filter) return false;
    await db.update(categoryFilters).set({ isActive: !filter.isActive }).where(eq(categoryFilters.id, id));
    return true;
  } catch {
    return false;
  }
}
