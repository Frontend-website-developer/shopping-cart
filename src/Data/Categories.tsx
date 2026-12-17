type Categories = {
    id: number,
    Title: string,
    Description: string,
    Image: string
}

const Categories : Categories[] = [
    {
        id: 1,
        Title: "Ready to Wear",
        Description: "Ready to wear dresses and outfits for women",
        Image: '/readytowear.webp'
    },
    {
        id: 2,
        Title: "Formal & Bridal",
        Description: "Elegant dresses and outfits for special occasions",
        Image: '/formalbridal.webp'
    },
    {
        id: 3,
        Title: "Made for You",
        Description: "Custom-made clothing and accessories",
        Image: '/madeforyou.webp'
    },
    {
        id: 4,
        Title: "Separates",
        Description: "Fashion accessories for all genders",
        Image: '/separates.webp'
    }
]

export {Categories};