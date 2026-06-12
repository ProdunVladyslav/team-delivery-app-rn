import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
  useMemo,
} from 'react';
import { loadJson, saveJson } from '../utils/storage';
import { DISHES, Dish } from '../constants/menu';

const STORAGE_KEY = 'cart_state';

export interface CartItem {
  dishId: string;
  quantity: number;
  dishSnapshot: Dish;
}

interface CartContextValue {
  items: CartItem[];
  isLoaded: boolean;
  totalCount: number;
  totalPrice: number;
  addItem: (dish: Dish, quantity?: number) => void;
  updateQuantity: (dishId: string, quantity: number) => void;
  removeItem: (dishId: string) => void;
  clearCart: () => void;
  getItemQuantity: (dishId: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load from storage on mount and validate against current menu
  useEffect(() => {
    let cancelled = false;
    loadJson<CartItem[]>(STORAGE_KEY, []).then((loaded) => {
      if (cancelled) return;
      // Remove orphaned items (dishes no longer in catalog)
      const valid = loaded.filter((it) => DISHES.some((d) => d.id === it.dishId));
      // Rehydrate snapshot from current menu in case data changed
      const rehydrated = valid.map((it) => {
        const current = DISHES.find((d) => d.id === it.dishId);
        return current ? { ...it, dishSnapshot: current } : it;
      });
      setItems(rehydrated);
      setIsLoaded(true);
    });
    return () => { cancelled = true; };
  }, []);

  // Persist with debounce
  const persist = useCallback((nextItems: CartItem[]) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      saveJson(STORAGE_KEY, nextItems).catch(() => {});
    }, 300);
  }, []);

  const addItem = useCallback((dish: Dish, quantity = 1) => {
    const qty = Math.max(1, Math.min(quantity, 99));
    setItems((prev) => {
      const existing = prev.find((it) => it.dishId === dish.id);
      let next: CartItem[];
      if (existing) {
        next = prev.map((it) =>
          it.dishId === dish.id
            ? { ...it, quantity: Math.min(it.quantity + qty, 99) }
            : it
        );
      } else {
        next = [...prev, { dishId: dish.id, quantity: qty, dishSnapshot: dish }];
      }
      persist(next);
      return next;
    });
  }, [persist]);

  const updateQuantity = useCallback((dishId: string, quantity: number) => {
    const qty = Math.max(0, Math.min(quantity, 99));
    setItems((prev) => {
      let next: CartItem[];
      if (qty === 0) {
        next = prev.filter((it) => it.dishId !== dishId);
      } else {
        next = prev.map((it) =>
          it.dishId === dishId ? { ...it, quantity: qty } : it
        );
      }
      persist(next);
      return next;
    });
  }, [persist]);

  const removeItem = useCallback((dishId: string) => {
    setItems((prev) => {
      const next = prev.filter((it) => it.dishId !== dishId);
      persist(next);
      return next;
    });
  }, [persist]);

  const clearCart = useCallback(() => {
    setItems([]);
    persist([]);
  }, [persist]);

  const getItemQuantity = useCallback(
    (dishId: string) => items.find((it) => it.dishId === dishId)?.quantity ?? 0,
    [items]
  );

  const totalCount = useMemo(
    () => items.reduce((sum, it) => sum + it.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, it) => sum + it.dishSnapshot.price * it.quantity, 0),
    [items]
  );

  const value: CartContextValue = {
    items,
    isLoaded,
    totalCount,
    totalPrice,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    getItemQuantity,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
