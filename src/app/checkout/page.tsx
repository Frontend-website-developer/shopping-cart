"use client";

import {useState} from "react";
import CartPage from "../cart/page";
import CartItems from "@/Components/CartItems";


export default function CheckoutPage() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [street, setStreet] = useState("");
    const [Apartment, setApartment] = useState("");
    const [City, setCity] = useState("");
    const [postalCode, setPostalCode] = useState("");

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // Handle form submission logic here
        console.log("Form submitted:", { firstName, lastName, email });
    }

    return (
        <div className="flex flex-row flex-wrap">
            <div className="w-full md:w-2/3 p-4">
            <h1>Checkout</h1>
            <form onSubmit={handleSubmit}>
                <label className="block mb-4 ">First Name                    
                    <input className="text-[12px] border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First Name" />
                </label>
                <label className="block mb-4">
                    Last Name
                    <input className="text-[12px] border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last Name" />
                </label>
                <label className="block mb-4">
                    Email
                    <input className="text-[12px] border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
                </label>
                <label className="block mb-4">
                    Phone
                    <input className="text-[12px] border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" />
                </label>
                <h3>Address</h3>
                <div className="border border-gray-300 address mb-4 p-4 rounded-sm">
                    <label className="block mb-4"> Country
                    <input readOnly className="text-[12px] border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" type="text" value="Pakistan"/>
                    </label>
                    <label className="block mb-4"> Street
                    <input className="text-[12px] border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" type="text" value={street} onChange={(e) => setStreet(e.target.value)} placeholder="(*House#, *Street#, *Nearby Known Place, *Town Name)"/>
</label>
                    <label className="block mb-4"> Apartment
                    <input className="text-[12px] border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" type="text" value={Apartment} onChange={(e) => setApartment(e.target.value)} placeholder="Apartment, suite, etc. (optional)"/>
        </label>

        <label className="block mb-4"> City
                    <input className="text-[12px] border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" type="text" value={City} onChange={(e) => setCity(e.target.value)} placeholder="City"/>
        </label>

        <label className="block mb-4"> Postal Code
                    <input className="text-[12px] border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" type="text" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} placeholder="Postal Code"/>
        </label>                    
                
                </div>
                
                <button className="bg-[#1e2939] text-white py-2 px-4 rounded hover:bg-[#c28520]" type="submit">Complete Order</button>
            </form>
            </div>
            <div className="w-full md:w-1/3 p-4">
                <CartItems />
            </div>
        </div>
    );
}