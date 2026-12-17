"use client";

import {useAppSelector} from "../store/hooks";
import {Products} from "../Data/Products";

export default function CartItems() {
    const cartItems = useAppSelector((state) => state.cart.items);

    return (
    <>
        {cartItems.map((item) => (
            <div key={item.id}>
                <h3>{item.productName}</h3>
                <p><img className="max-w-[100px]" src={item.productImage} alt={item.productName} /></p>
                <p>Quantity: {item.quantity}</p>
            </div>
        ))}
        </>
    )
}