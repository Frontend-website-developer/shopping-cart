"use client";

import Link from "next/link";
import { useAppSelector } from "../store/hooks";
import { ShoppingCart } from "lucide-react";

export default function CartLink() {
  const itemCount = useAppSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0),
  );

  return (
    <Link href="/cart" className="text-white hover:underline relative">
      <ShoppingCart /> <span className="absolute -top-2 -right-2 bg-[#dd9c33] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{itemCount}</span>
    </Link>
  );
}
