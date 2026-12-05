"use client";

import { CartProvider } from "@/components/cart/cart-context";
import CartDrawer from "@/components/cart/CartDrawer";
import { StoreProvider } from "@/components/store/store-context";
import type { ReactNode } from "react";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      <CartProvider>
        {children}
        <CartDrawer />
      </CartProvider>
    </StoreProvider>
  );
}
