"use client";

import Image from "next/image";
import Link from "next/link";
import { Products } from "../../Data/Products";
import {
  clearCart,
  removeFromCart,
  setQuantity,
} from "../../store/cartSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";

const CURRENCY = "PKR";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);
  const cartItems = items.flatMap((item) => {
    const product = Products.find((product) => product.id === item.productId);
    return product ? [{ ...item, product }] : [];
  });
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.Price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <main className="mx-auto w-full max-w-4xl px-4 py-12">
        <h1 className="text-3xl font-semibold">Your cart</h1>
        <p className="mt-4">Your cart is empty.</p>
        <Link href="/" className="mt-6 inline-block underline">
          Continue shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-12">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Your cart</h1>
        <button
          type="button"
          onClick={() => dispatch(clearCart())}
          className="text-sm underline"
        >
          Clear cart
        </button>
      </div>

      <ul className="mt-8 divide-y">
        {cartItems.map((item) => (
          <li
            key={`${item.productId}-${item.size}`}
            className="flex flex-wrap items-center gap-4 py-6"
          >
            <Image
              src={item.product.Image[0]}
              alt={item.product.Title}
              width={112}
              height={112}
              className="h-28 w-28 rounded object-cover"
            />
            <div className="min-w-0 flex-1">
              <h2 className="font-medium">{item.product.Title}</h2>
              <p className="mt-1 text-sm text-gray-600">Size: {item.size}</p>
              <p className="mt-1">
                {CURRENCY} {item.product.Price.toFixed(2)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label={`Decrease quantity of ${item.product.Title}`}
                disabled={item.quantity <= 1}
                onClick={() =>
                  dispatch(
                    setQuantity({
                      productId: item.productId,
                      productName: item.product.Title,
                      productImage: item.product.Image[0],
                      price: item.product.Price,
                      size: item.size,
                      quantity: item.quantity - 1,
                    }),
                  )
                }
                className="rounded border px-3 py-1 disabled:opacity-40"
              >
                −
              </button>
              <span>{item.quantity}</span>
              <button
                type="button"
                aria-label={`Increase quantity of ${item.product.Title}`}
                disabled={item.quantity >= item.product.Quantity}
                onClick={() =>
                  dispatch(
                    setQuantity({
                      productId: item.productId,
                      productName: item.product.Title,
                      productImage: item.product.Image[0],
                      price: item.product.Price,
                      size: item.size,
                      quantity: item.quantity + 1,
                    }),
                  )
                }
                className="rounded border px-3 py-1 disabled:opacity-40"
              >
                +
              </button>
            </div>
            <p className="w-full text-right font-medium sm:w-28">
              {CURRENCY} {(item.product.Price * item.quantity).toFixed(2)}
            </p>
            <button
              type="button"
              onClick={() =>
                dispatch(
                  removeFromCart({
                    productId: item.productId,
                    size: item.size,
                  }),
                )
              }
              className="text-sm underline"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex justify-end border-t pt-6">
        <p className="text-xl font-semibold">
          Subtotal: {CURRENCY} {subtotal.toFixed(2)}
        </p>
      </div>

      <Link href="/checkout" className="mt-8 inline-block rounded bg-[#1e2939] px-6 py-3 text-white hover:bg-[#c28520]">
        Proceed to Checkout
      </Link>
    </main>
  );
}
