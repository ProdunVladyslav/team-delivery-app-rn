import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from 'react';
import { loadJson, saveJson } from '../utils/storage';
import { CartItem } from './CartContext';

const STORAGE_KEY = 'order_history';
const MAX_ORDERS = 50;

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  createdAt: string;
  deliveryAddress: string;
  itemCount: number;
}

interface OrderContextValue {
  orders: Order[];
  isLoaded: boolean;
  createOrder: (items: CartItem[], total: number, deliveryAddress: string) => Promise<void>;
}

const OrderContext = createContext<OrderContextValue | null>(null);

function generateOrderId(): string {
  return `ord-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadJson<Order[]>(STORAGE_KEY, []).then((loaded) => {
      if (!cancelled) {
        setOrders(loaded);
        setIsLoaded(true);
      }
    });
    return () => { cancelled = true; };
  }, []);

  const createOrder = useCallback(async (items: CartItem[], total: number, deliveryAddress: string) => {
    if (!deliveryAddress.trim()) {
      throw new Error('Delivery address is required');
    }
    if (items.length === 0) {
      throw new Error('Cart is empty');
    }

    const order: Order = {
      id: generateOrderId(),
      items: [...items],
      total,
      createdAt: new Date().toISOString(),
      deliveryAddress: deliveryAddress.trim(),
      itemCount: items.reduce((s, it) => s + it.quantity, 0),
    };

    setOrders((prev) => {
      const next = [order, ...prev];
      if (next.length > MAX_ORDERS) {
        next.length = MAX_ORDERS;
      }
      saveJson(STORAGE_KEY, next).catch(() => {});
      return next;
    });
  }, []);

  const value: OrderContextValue = useMemo(
    () => ({ orders, isLoaded, createOrder }),
    [orders, isLoaded, createOrder]
  );

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrders must be used inside <OrderProvider>');
  return ctx;
}
