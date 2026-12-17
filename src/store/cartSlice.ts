import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { Products } from "../Data/Products";

export type CartItem = {
  productId: number;
  productName: string;
  productImage: string;
  size: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(
      state,
      action: PayloadAction<{ productId: number; productName: string; productImage: string; size:  string; quantity: number }>,
    ) {
      const { productId, productName, productImage, size, quantity } = action.payload;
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
        state.items.push({ productId, productName, productImage, size, quantity: addedQuantity });
      }
    },
    setCart(state, action: PayloadAction<CartItem[]>) {
      state.items = action.payload;
    },
    setQuantity(
      state,
      action: PayloadAction<{ productId: number; productName: string; productImage: string; size: string; quantity: number }>,
    ) {
      const { productId, productName, productImage, size, quantity } = action.payload;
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
  },
});

export const { addToCart, setCart, setQuantity, removeFromCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
