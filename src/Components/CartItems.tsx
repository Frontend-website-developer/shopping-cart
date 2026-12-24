"use client";

import {useAppSelector} from "../store/hooks";
import {Products} from "../Data/Products";

export default function CartItems() {
    const cartItems = useAppSelector((state) => state.cart.items);
    // Grand Total Calculation
    const grandTotal = cartItems.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
    return (
    <>
        {cartItems.map((item) => (
            <div key={item.productId}>
                <div className="flex flex-row justify-between items-center mb-4">
                    <div className="relative">
                        <img className="max-h-[70px] rounded-sm" src={item.productImage} alt={item.productName} />
                        <span className="absolute top-[-10px] right-[-10px] bg-gray-800 text-white rounded-full w-auto h-auto p-2 py-[2px] flex items-center justify-center text-[12px]">
                            {item.quantity}
                        </span>
                    </div>
                    <div className="flex-1 ml-4">
                        <h3>{item.productName}</h3>                        
                        
                        <p className="text-[13px]">PKR{item.price.toFixed(2)}</p>
                                             
                    </div>

                    
                </div>
            </div>
        ))}
        <div className="border-t mt-4 pt-4">
                <h2 className="text-xl font-bold">
                    Grand Total: PKR{grandTotal.toFixed(2)}
                </h2>
            </div>
        </>
    )
}