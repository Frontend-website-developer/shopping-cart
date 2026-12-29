import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Products } from "../../../Data/Products";
import ProductCard from "@/Components/ProductCard";

async function CategoryContent({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    const products = Products.filter(
        (product) =>
            product.Category.toLowerCase() === slug.toLowerCase()
    );

    if (products.length === 0) {
        notFound();
    }

    return (
        <div>
            <h1 className="text-center my-6">{slug}</h1>
<div className="grid grid-cols-4 gap-4">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />                
            ))}
            </div>
        </div>
    );
}


export default function CategoryPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    return (
        <Suspense fallback={<p>Loading category...</p>}>
            <CategoryContent params={params} />
        </Suspense>
    );
}