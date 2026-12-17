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
        Category: "Kani Pashmina",
        Sizes: ["L"],
        Image: ["/kani-pashmina-1.jpeg", "/kani-pashmina-2.jpeg"]
    },
    {
        id: 2,
        Title: "Elegant Chiffon Party Wear",
        Description: "Flowy chiffon outfit with intricate sequin and thread work on the front panel. Paired with a net dupatta and silk trousers. Designed to make you stand out at weddings, dholkis and evening events.",
        Price: 45,
        Quantity: 5,
        Category: "Party Wear",
        Sizes: ["S", "M", "L"],
        Image: ["/ecommerce-1.jpg", "/ecommerce-1.jpg", "/ecommerce-1.jpg"]
    },
    {
        id: 3,
        Title: "Classic Cotton Kurti",
        Description: "Everyday comfort meets style in this pure cotton kurti with a minimal block print. Relaxed fit, side slits and three-quarter sleeves make it ideal for work, university or a day out. Easy to wash and care for.",
        Price: 18,
        Quantity: 25,
        Category: "Casual",
        Sizes: ["XS", "S", "M", "L", "XL"],
        Image: ["/ecommerce-1.jpg", "/ecommerce-1.jpg", "/ecommerce-1.jpg"]
    },
    {
        id: 4,
        Title: "Velvet Winter Shawl Suit",
        Description: "Rich velvet shirt with gold tilla embroidery, paired with a warm woven shawl and matching trousers. Keeps you cozy while looking graceful at winter functions. Limited stock available.",
        Price: 60,
        Quantity: 0,
        Category: "Winter",
        Sizes: ["M", "L", "XL"],
        Image: ["/ecommerce-1.jpg", "/ecommerce-1.jpg", "/ecommerce-1.jpg"]
    },
]


export {Products};
