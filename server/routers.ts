import { router } from "./_core/trpc";
import { systemRouter } from "./_core/systemRouter";
import { authRouter } from "./routers/authRouter";
import { cartRouter } from "./routers/cartRouter";
import { productRouter } from "./routers/productRouter";
import { categoryRouter } from "./routers/categoryRouter";
import { walletRouter } from "./routers/walletRouter";
import { orderRouter } from "./routers/orderRouter";
import { supportRouter } from "./routers/supportRouter";
import { messageRouter } from "./routers/messageRouter";
import { searchRouter } from "./routers/searchRouter";
import { sellerRouter } from "./routers/sellerRouter";
import { adminRouter } from "./routers/adminRouter";

export const appRouter = router({
  system:     systemRouter,
  auth:       authRouter,
  cart:       cartRouter,
  products:   productRouter,
  categories: categoryRouter,
  wallet:     walletRouter,
  orders:     orderRouter,
  support:    supportRouter,
  messages:   messageRouter,
  search:     searchRouter,
  seller:     sellerRouter,
  admin:      adminRouter,
});

export type AppRouter = typeof appRouter;
