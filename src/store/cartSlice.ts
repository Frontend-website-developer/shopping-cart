import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { Products } from "../Data/Products";

export type CartItem = {
  productId: number;
  productName: string;
  productImage: string;
  size: string;
  quantity: number;
  price: number;
};

type CartState = {
  items: CartItem[];
  isCartOpen: boolean;
};

const initialState: CartState = {
  items: [],
  isCartOpen: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(
      state,
      action: PayloadAction<{ productId: number; productName: string; productImage: string; price: number; size:  string; quantity: number }>,
    ) {
      const { productId, productName, productImage, price, size, quantity } = action.payload;
      const product = Products.find((item) => item.id === productId);

      if (!product || !product.Sizes.includes(size) || product.Quantity <= 0) {
        return;
      }

      const existingItem = state.items.find(
        (item) => item.productId === productId && item.size === size,
      );
      const addedQuantity = Math.min(Math.max(1, quantity), product.Quantity);

      if (existingItem) {
        existingItem.quantity = Math.min(
          product.Quantity,
          existingItem.quantity + addedQuantity,
        );
      } else {
        state.items.push({ productId, productName, productImage, price, size, quantity: addedQuantity });
      }
    },
    setCart(state, action: PayloadAction<CartItem[]>) {
      state.items = action.payload;
    },
    setQuantity(
      state,
      action: PayloadAction<{ productId: number; productName: string; productImage: string; price: number; size: string; quantity: number }>,
    ) {
      const { productId, productName, productImage, price, size, quantity } = action.payload;
      const product = Products.find((item) => item.id === productId);
      const item = state.items.find(
        (cartItem) => cartItem.productId === productId && cartItem.size === size,
      );

      if (!product || !item) {
        return;
      }

      item.quantity = Math.max(1, Math.min(quantity, product.Quantity));
    },
    removeFromCart(
      state,
      action: PayloadAction<{ productId: number; size: string }>,
    ) {
      state.items = state.items.filter(
        (item) =>
          item.productId !== action.payload.productId ||
          item.size !== action.payload.size,
      );
    },
    clearCart(state) {
      state.items = [];
    },
    openCart(state) {
      state.isCartOpen = true;
    },
    closeCart(state) {
      state.isCartOpen = false;
    }
  },
});

export const { addToCart, setCart, setQuantity, removeFromCart, clearCart, openCart, closeCart } =
  cartSlice.actions;
export default cartSlice.reducer;
