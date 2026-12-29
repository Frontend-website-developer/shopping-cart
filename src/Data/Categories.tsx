type Categories = {
    id: number,
    Title: string,
    Description: string,
    Image: string,
    slug: string
}

const Categories : Categories[] = [
    {
        id: 1,
        Title: "Stitched",
        Description: "Ready to wear dresses and outfits for women",
        Image: '/readytowear.webp',
        slug: 'stitched'
    },
    {
        id: 2,
        Title: "Unstitched",
        Description: "Elegant dresses and outfits for special occasions",
        Image: '/formalbridal.webp',
        slug: 'unstitched'
    },
    {
        id: 3,
        Title: "New Arrivals",
        Description: "Custom-made clothing and accessories",
        Image: '/madeforyou.webp',
        slug: 'newarrivals'
    },
    {
        id: 4,
        Title: "Separates",
        Description: "Fashion accessories for all genders",
        Image: '/separates.webp',
        slug: 'separates'
    }
]

export {Categories};