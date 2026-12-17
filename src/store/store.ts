import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

type CartRootState = {
  cart: ReturnType<typeof cartReducer>;
};

const rootReducer = (
  state: CartRootState | undefined,
  action: Parameters<typeof cartReducer>[1],
): CartRootState => ({
  cart: cartReducer(state?.cart, action),
});

export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
