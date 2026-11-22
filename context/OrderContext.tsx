"use client";

import React, { createContext, useContext, useState } from "react";
import { IRANI_MENU, IraniMenuItem, OUTLETS, Outlet } from "@/lib/iraniData";

interface CartEntry {
  item: IraniMenuItem;
  qty: number;
}

interface OrderContextType {
  selectedOutlet: Outlet;
  setSelectedOutletByArea: (area: string) => void;
  cart: Record<string, number>;
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  cartEntries: CartEntry[];
  totalItems: number;
  subtotal: number;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

const OrderContext = createContext<OrderContextType | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [selectedOutletArea, setSelectedOutletArea] = useState<string>(OUTLETS[0].area);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);

  const selectedOutlet =
    OUTLETS.find((o) => o.area === selectedOutletArea) || OUTLETS[0];

  const setSelectedOutletByArea = (area: string) => {
    setSelectedOutletArea(area);
  };

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      if (!copy[id]) return copy;
      if (copy[id] === 1) delete copy[id];
      else copy[id] -= 1;
      return copy;
    });
  };

  const clearCart = () => setCart({});

  const cartEntries: CartEntry[] = Object.entries(cart)
    .map(([id, qty]) => {
      const item = IRANI_MENU.find((m) => m.id === id);
      return item ? { item, qty } : null;
    })
    .filter((x): x is CartEntry => x !== null);

  const totalItems = cartEntries.reduce((sum, e) => sum + e.qty, 0);
  const subtotal = cartEntries.reduce((sum, e) => sum + e.item.price * e.qty, 0);

  return (
    <OrderContext.Provider
      value={{
        selectedOutlet,
        setSelectedOutletByArea,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        cartEntries,
        totalItems,
        subtotal,
        drawerOpen,
        setDrawerOpen,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used inside OrderProvider");
  return ctx;
}