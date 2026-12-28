"use client";

import Image from 'next/image'
import Link from 'next/link'
import CartLink from './CartLink'
import {ShoppingCart} from 'lucide-react'
import CartContent from './CartContent';
import {X} from 'lucide-react';
import { useState } from 'react';
import {useAppDispatch, useAppSelector } from '@/store/hooks';
import { closeCart } from '@/store/cartSlice';

function Header() {
  const dispatch = useAppDispatch();
  const isCartOpen = useAppSelector(
  (state) => state.cart.isCartOpen,
);
  return (
    <>
    {isCartOpen && (
    <aside className="fixed top-0 right-0 w-full md:w-120 h-full bg-white shadow-lg z-50 overflow-y-auto">
      
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="text-lg font-semibold">Shopping Cart</h2>
        <button onClick={() => dispatch(closeCart())} className="text-gray-500 hover:text-gray-700">
          <X className="w-5 h-5" />
        </button>
      </div>
      <CartContent />
    </aside>)
}
    <div className='flex items-center justify-between bg-gray-800 p-4 py-6 text-white'>
      <Link href="/">
        <Image src="/logo.png" alt="Logo" width={200} height={80} className='w-50' />
      </Link>
      <CartLink />
    </div>
    </>
  );
}

export default Header;