"use client";

import Image from "next/image";
import Link from "next/link";
import {Trash} from "lucide-react";
import {Products} from "../Data/Products";
import {clearCart, closeCart, removeFromCart, setQuantity} from "../store/cartSlice";
import {useAppDispatch, useAppSelector} from "../store/hooks";

const CURRENCY = "PKR";

export default function CartContent() {
    const dispatch = useAppDispatch();
    const items = useAppSelector((state) => state.cart.items);
    const cartItems = items.flatMap((item) => {
        const product = Products.find((product) => product.id === item.productId);
        return product ? [{ ...item, product }]: [];
    })
    const subtotal = cartItems.reduce((total, item) => total + item.product.Price * item.quantity, 0);

if (cartItems.length === 0) {
    return (
        <h1 className="text-3xl font-semibold">Your cart is empty.</h1>
    )
}   


    return (
        <div className="flex flex-col">

        <div className="overflow-y-scroll max-h-[calc(100vh-200px)]">
        <ul className="mt-8 divide-y">
                {cartItems.map((item) => (
                  <li
                    key={`${item.productId}-${item.size}`}
                    className="flex flex-wrap items-center gap-4 p-6"
                  >
                    <Image
                      src={item.product.Image[0]}
                      alt={item.product.Title}
                      width={112}
                      height={112}
                      className="h-28 w-28 rounded object-cover"
                    />
                    <div className="min-w-0">
                      <h2 className="font-medium">{item.product.Title}</h2>
                      <p className="mt-1 text-sm text-gray-600">Size: {item.size}</p>
                      <p className="mt-1">
                        {CURRENCY} {item.product.Price.toFixed(2)}
                      </p>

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

                      <p className="w-full text-right font-medium sm:w-28">
                      {CURRENCY} {(item.product.Price * item.quantity).toFixed(2)}
                    </p>
                    </div>
                    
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
                      <Trash className="w-4 h-4" />
                    </button>
                    </div>

                  </li>
                ))}
              </ul>
              </div>
              <div className="mt-4 flex justify-between items-center px-4">
                <p className="text-lg font-semibold">Subtotal:</p>
                <p className="text-lg font-bold">
                  {CURRENCY} {subtotal.toFixed(2)}
                </p>
              </div>
              <Link href="/checkout" onClick={() => dispatch(closeCart())} className="mt-4 mx-4 bg-gray-800 text-white py-2 px-4 rounded hover:bg-gray-700 text-center">
                Proceed to Checkout
              </Link>
            </div>
          );
        }

