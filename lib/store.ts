"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem } from "./types";

interface StoreState {
    selectedCategory: string | null;
    cart: CartItem[];
    setSelectedCategory: (categoryId: string | null) => void;
    addToCart: (item: Omit<CartItem, "quantity">) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    itemCount: () => number;
    cartTotal: () => number;
}

export const useStore = create<StoreState>()(
    persist(
        (set, get) => ({
            selectedCategory: null,
            cart: [],
            setSelectedCategory: (categoryId) => set({ selectedCategory: categoryId }),
            addToCart: (item) => {
                const existing = get().cart.find((cartItem) => cartItem.id === item.id);
                if (existing) {
                    set({
                        cart: get().cart.map((cartItem) =>
                            cartItem.id === item.id
                                ? { ...cartItem, quantity: cartItem.quantity + 1 }
                                : cartItem
                        ),
                    });
                    return;
                }

                set({ cart: [...get().cart, { ...item, quantity: 1 }] });
            },
            removeFromCart: (id) =>
                set({ cart: get().cart.filter((item) => item.id !== id) }),
            updateQuantity: (id, quantity) => {
                if (quantity < 1) {
                    set({ cart: get().cart.filter((item) => item.id !== id) });
                    return;
                }
                set({
                    cart: get().cart.map((item) =>
                        item.id === id ? { ...item, quantity } : item
                    ),
                });
            },
            clearCart: () => set({ cart: [] }),
            itemCount: () => get().cart.reduce((sum, item) => sum + item.quantity, 0),
            cartTotal: () =>
                get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
        }),
        {
            name: "pizza-market-cart-v1",
            partialize: (state) => ({ cart: state.cart }),
        }
    )
);
