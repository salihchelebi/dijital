// @refresh reset
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export type CartItemClient = {
  id: number;
  productKey: string;
  productName: string;
  productImage: string | null;
  productPrice: number;
  quantity: number;
};

type CartContextValue = {
  items: CartItemClient[];
  totalCount: number;
  totalPrice: number;
  isLoading: boolean;
  addToCart: (product: { productKey: string; productName: string; productImage?: string; productPrice: number }) => void;
  removeFromCart: (productKey: string) => void;
  updateQty: (productKey: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const GUEST_CART_KEY = 'dpz_guest_cart_v1';

function readGuestCart(): CartItemClient[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(GUEST_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeGuestCart(items: CartItemClient[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const utils = trpc.useUtils();
  const [guestItems, setGuestItems] = useState<CartItemClient[]>(() => readGuestCart());

  const { data: user, isLoading: isAuthLoading } = trpc.auth.me.useQuery(undefined, {
    retry: false,
    throwOnError: false,
  } as any);

  const isAuthed = !!user;

  const { data: cartData, isLoading: isCartLoading } = trpc.cart.get.useQuery(undefined, {
    enabled: isAuthed,
    retry: false,
    throwOnError: false,
  } as any);

  useEffect(() => {
    if (!isAuthed) writeGuestCart(guestItems);
  }, [guestItems, isAuthed]);

  const addMutation = trpc.cart.add.useMutation({
    onSuccess: () => { utils.cart.get.invalidate(); },
    onError: () => { toast.error('Sepete eklenemedi. Lütfen giriş yapın veya tekrar deneyin.'); },
  });

  const removeMutation = trpc.cart.remove.useMutation({
    onSuccess: () => { utils.cart.get.invalidate(); },
  });

  const updateQtyMutation = trpc.cart.updateQty.useMutation({
    onSuccess: () => { utils.cart.get.invalidate(); },
  });

  const clearMutation = trpc.cart.clear.useMutation({
    onSuccess: () => { utils.cart.get.invalidate(); },
  });

  const serverItems: CartItemClient[] = (cartData ?? []).map(item => ({
    ...item,
    productImage: item.productImage ?? null,
    productPrice: Number(item.productPrice),
  }));

  const items = isAuthed ? serverItems : guestItems;

  const totalCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const totalPrice = useMemo(() => items.reduce((sum, i) => sum + i.productPrice * i.quantity, 0), [items]);

  const upsertGuestItem = useCallback((product: { productKey: string; productName: string; productImage?: string; productPrice: number }) => {
    setGuestItems(current => {
      const existing = current.find(item => item.productKey === product.productKey);
      if (existing) {
        return current.map(item => item.productKey === product.productKey
          ? { ...item, quantity: item.quantity + 1 }
          : item);
      }
      return [
        ...current,
        {
          id: -Date.now(),
          productKey: product.productKey,
          productName: product.productName,
          productImage: product.productImage ?? null,
          productPrice: product.productPrice,
          quantity: 1,
        },
      ];
    });
  }, []);

  const addToCart = useCallback((product: { productKey: string; productName: string; productImage?: string; productPrice: number }) => {
    if (!isAuthed) {
      upsertGuestItem(product);
      return;
    }

    addMutation.mutate({
      productKey: product.productKey,
      productName: product.productName,
      productImage: product.productImage ?? '',
      productPrice: product.productPrice,
    });
  }, [addMutation, isAuthed, upsertGuestItem]);

  const removeFromCart = useCallback((productKey: string) => {
    if (!isAuthed) {
      setGuestItems(current => current.filter(item => item.productKey !== productKey));
      return;
    }
    removeMutation.mutate({ productKey });
  }, [isAuthed, removeMutation]);

  const updateQty = useCallback((productKey: string, quantity: number) => {
    if (!isAuthed) {
      setGuestItems(current => quantity <= 0
        ? current.filter(item => item.productKey !== productKey)
        : current.map(item => item.productKey === productKey ? { ...item, quantity } : item));
      return;
    }
    updateQtyMutation.mutate({ productKey, quantity });
  }, [isAuthed, updateQtyMutation]);

  const clearCart = useCallback(() => {
    if (!isAuthed) {
      setGuestItems([]);
      return;
    }
    clearMutation.mutate();
  }, [clearMutation, isAuthed]);

  return (
    <CartContext.Provider value={{
      items,
      totalCount,
      totalPrice,
      isLoading: isAuthLoading || (isAuthed && isCartLoading),
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
