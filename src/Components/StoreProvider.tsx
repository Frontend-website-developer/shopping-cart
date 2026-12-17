"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { Products } from "../Data/Products";
import type { CartItem } from "../store/cartSlice";
import { setCart } from "../store/cartSlice";
import { makeStore, type AppStore } from "../store/store";

const CART_STORAGE_KEY = "rscollection-cart";

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const item = value as Partial<CartItem>;
  const product = Products.find((product) => product.id === item.productId);

  return (
    typeof item.productId === "number" &&
    typeof item.size === "string" &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    product !== undefined &&
    product.Sizes.includes(item.size) &&
    item.quantity <= product.Quantity
  );
}

function readCart(): CartItem[] {
  try {
    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!storedCart) {
      return [];
    }

    const parsed: unknown = JSON.parse(storedCart);
    if (!Array.isArray(parsed)) {
      throw new Error("Saved cart data is not an array");
    }

    return parsed.filter(isCartItem);
  } catch (error) {
    console.error("Could not load the saved cart from local storage.", error);
    return [];
  }
}

function writeCart(items: CartItem[]) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Could not save the cart to local storage.", error);
  }
}

function CartPersistence({ store }: { store: AppStore }) {
  useEffect(() => {
    const items = readCart();
    store.dispatch(setCart(items));
    writeCart(items);

    return store.subscribe(() => {
      writeCart(store.getState().cart.items);
    });
  }, [store]);

  return null;
}

export default function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makeStore);

  return (
    <Provider store={store}>
      <CartPersistence store={store} />
      {children}
    </Provider>
  );
}
