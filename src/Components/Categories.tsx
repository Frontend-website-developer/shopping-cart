import {Categories} from '../Data/Categories'
import Image from 'next/image'
import Link from 'next/link'
const categories = () => {
    return (
        <div className='grid grid-cols-2 md:grid md:grid-cols-4 gap-4'>

        {Categories.map((category) => (
            <Link href={`category/${category.slug}`}>
            <div key={category.id} className='relative'>
                <Image src={category.Image} alt={category.Title} width={500} height={500} />
                <div className='text-center bg-[#fff] absolute bottom-[20px] left-[20px] w-auto py-2 px-2'>
                    <h3>{category.Title}</h3>
                </div>
            </div>
            </Link>
        ))
        }
</div>
    )}


export default categories