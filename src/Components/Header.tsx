import Image from 'next/image'
import CartLink from './CartLink'
import {ShoppingCart} from 'lucide-react'

function Header() {
  return (
    <div className='flex items-center justify-between bg-gray-800 p-4 py-6 text-white'>
      <Image src="/logo.png" alt="Logo" width={200} height={80} className='w-50' />
      <CartLink />
    </div>
  );
}

export default Header;