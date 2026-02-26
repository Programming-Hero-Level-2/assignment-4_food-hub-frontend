'use client';

/**
 * CartContext.tsx  (global — lives at the (public) layout level)
 *
 * Provides cart state to the entire (public) segment: restaurant pages,
 * checkout page, header cart icon, etc.
 *
 * When integrating a real API replace the local useState with server mutations
 * (React Query, SWR, or server actions) inside the same provider.
 */

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import type { Meal } from '@/types';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface CartLineItem {
  meal: Meal;
  quantity: number;
}

interface CartContextValue {
  items: CartLineItem[];
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  addItem: (meal: Meal) => void;
  removeItem: (mealId: string) => void;
  updateQuantity: (mealId: string, quantity: number) => void;
  clearCart: () => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const CartContext = createContext<CartContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

const DELIVERY_FEE = 2.5;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartLineItem[]>([]);

  const addItem = useCallback((meal: Meal) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.meal.id === meal.id);
      if (existing) {
        return prev.map((i) =>
          i.meal.id === meal.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { meal, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((mealId: string) => {
    setItems((prev) => prev.filter((i) => i.meal.id !== mealId));
  }, []);

  const updateQuantity = useCallback((mealId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.meal.id !== mealId));
    } else {
      setItems((prev) =>
        prev.map((i) => (i.meal.id === mealId ? { ...i, quantity } : i)),
      );
    }
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = useMemo(
    () => items.reduce((acc, i) => acc + i.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((acc, i) => acc + i.meal.price * i.quantity, 0),
    [items],
  );

  const total = subtotal + (items.length > 0 ? DELIVERY_FEE : 0);

  const value: CartContextValue = {
    items,
    totalItems,
    subtotal,
    deliveryFee: DELIVERY_FEE,
    total,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
