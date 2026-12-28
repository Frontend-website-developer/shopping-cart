export type Product = {
    id: number,
    Title: string,
    Description: string,
    Price: number,
    Quantity: number,   // stock available
    Category: string,
    Sizes: string[],
    Image: string[]
}

const Products : Product[] = [
    {
        id: 1,
        Title: "Fine Kani Pashmina Long Kaftan",
        Description: "Size large 23 chest, Length 54",
        Price: 7000,
        Quantity: 12,
        Category: "Stitched",
        Sizes: ["L"],
        Image: ["/kani-pashmina-1.jpeg", "/kani-pashmina-2.jpeg"]
    },
    {
        id: 2,
        Title: "Fine Kani Pashmina Long Kaftan",
        Description: "Size large 23 chest, Length 54",
        Price: 7000,
        Quantity: 12,
        Category: "Stitched",
        Sizes: ["L"],
        Image: ["/kani-pashmina-1.jpeg", "/kani-pashmina-2.jpeg"]
    },
    {
        id: 3,
        Title: "Fine Kani Pashmina Long Kaftan",
        Description: "Size large 23 chest, Length 54",
        Price: 7000,
        Quantity: 12,
        Category: "Stitched",
        Sizes: ["L"],
        Image: ["/kani-pashmina-1.jpeg", "/kani-pashmina-2.jpeg"]
    },
    {
        id: 4,
        Title: "Fine Kani Pashmina Long Kaftan",
        Description: "Size large 23 chest, Length 54",
        Price: 7000,
        Quantity: 12,
        Category: "Stitched",
        Sizes: ["L"],
        Image: ["/kani-pashmina-1.jpeg", "/kani-pashmina-2.jpeg"]
    },
    {
        id: 5,
        Title: "Original Dupatta with Premium Lace Work – Gotta, Velvet & Coin/Kinari Lace",
        Description: `Original Dupatta Collection 
Add a touch of luxury and tradition to your look with our beautifully handcrafted dupatta. Each piece is designed with premium detailing and exquisite lace finishes — a true blend of elegance and craftsmanship.

Details:
 Fabric: High-quality original dupatta fabric
 Lace Options:

Gotta Lace

Velvet Lace

Coin 🪙 / Kinari Lace
Price: Rs. 5,500 only
Delivery Time: 4–6 Days
 Perfect for festive wear, weddings, and formal occasions

🪸 Style it with your favorite outfit and make every occasion special!`,

Price: 5000,
Quantity: 10,
Category: "Unstitched",
Sizes: [],
Image: ["/original-dupatta-with-premium-lace-work.webp"]
    }
]


export {Products};
