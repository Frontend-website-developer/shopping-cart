"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Products } from "../Data/Products";
import { addToCart, openCart } from "../store/cartSlice";
import { useAppDispatch } from "../store/hooks";

const CURRENCY = "PKR"

const SingleProduct = ({ id }: { id: string }) => {
    const product = Products.find((item) => item.id === Number(id))
    const dispatch = useAppDispatch()

    const [activeImage, setActiveImage] = useState(0)
    const [selectedSize, setSelectedSize] = useState<string | null>(null)
    const [qty, setQty] = useState(1)
    const [addedToCart, setAddedToCart] = useState(false)
    const [isCartOpen, setIsCartOpen] = useState(false)

    if (!product) {
        return (
            <div>
                <div className="py-20">
                    <h2>Product not found</h2>
                    <Link href="/" className="underline">Back to home</Link>
                </div>
            </div>
        )
    }

    const inStock = product.Quantity > 0
    const lowStock = inStock && product.Quantity <= 5

    const decrease = () => setQty((q) => Math.max(1, q - 1))
    const increase = () => setQty((q) => Math.min(product.Quantity, q + 1))

    const handleAddToCart = () => {
        if (!selectedSize) {
            alert("Please select a size")
            return
        }
        dispatch(addToCart({ productId: product.id, productImage: product.Image[0], productName: product.Title, price: product.Price, size: selectedSize, quantity: qty }))
        setAddedToCart(true);
        setIsCartOpen(true);
        dispatch(openCart());
    }

    return (
        <div>
            <div className="max-w-6xl mx-auto px-4 py-10 text-left">
                <Link href="/" className="text-sm text-gray-500 hover:text-black">
                    ← Back to products
                </Link>

                <div className="grid md:grid-cols-2 gap-10 mt-6">
                    {/* Image gallery */}
                    <div>
                        <Image
                            src={product.Image[activeImage]}
                            alt={product.Title}
                            width={800}
                            height={800}
                            className="w-full aspect-square object-cover rounded-lg border"
                        />
                        <div className="flex gap-3 mt-4">
                            {product.Image.map((img, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveImage(index)}
                                    className={`w-20 h-20 rounded-md overflow-hidden border-2 ${
                                        activeImage === index ? "border-gray-800" : "border-transparent"
                                    }`}
                                >
                                    <Image
                                        src={img}
                                        alt=""
                                        width={80}
                                        height={80}
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product details */}
                    <div className="flex flex-col gap-5">
                        <span className="text-sm uppercase tracking-wide text-gray-500">
                            {product.Category}
                        </span>
                        <h1 className="!text-3xl !m-0 font-semibold">{product.Title}</h1>
                        <p className="text-2xl font-semibold text-gray-900">
                            {CURRENCY}{product.Price.toFixed(2)}
                        </p>

                        {/* Stock status */}
                        <p
                            className={`text-sm font-medium ${
                                !inStock ? "text-red-600" : lowStock ? "text-orange-500" : "text-green-600"
                            }`}
                        >
                            {!inStock
                                ? "Out of stock"
                                : lowStock
                                ? `Only ${product.Quantity} left!`
                                : `In stock (${product.Quantity} available)`}
                        </p>

                        <p className="leading-relaxed">{product.Description}</p>

                        {/* Sizes */}
                        <div>
                            <p className="font-medium text-gray-900 mb-2">Size</p>
                            <div className="flex gap-2">
                                {product.Sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => {
                                            setSelectedSize(size)
                                            setAddedToCart(false)
                                        }}
                                        disabled={!inStock}
                                        className={`w-12 h-10 border rounded-md disabled:opacity-40 ${
                                            selectedSize === size
                                                ? "bg-gray-800 text-white border-gray-800"
                                                : "hover:border-gray-800"
                                        }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity + Add to cart */}
                        <div className="flex items-center gap-4">
                            <div className="flex items-center border rounded-md">
                                <button
                                    onClick={decrease}
                                    disabled={!inStock || qty <= 1}
                                    className="px-4 py-2 disabled:opacity-40"
                                >
                                    −
                                </button>
                                <span className="px-4">{inStock ? qty : 0}</span>
                                <button
                                    onClick={increase}
                                    disabled={!inStock || qty >= product.Quantity}
                                    className="px-4 py-2 disabled:opacity-40"
                                >
                                    +
                                </button>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                disabled={!inStock}
                                className="flex-1 bg-gray-800 text-white py-3 rounded-md hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {!inStock ? "Out of Stock" : addedToCart ? "Added to Cart" : "Add to Cart"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default SingleProduct
