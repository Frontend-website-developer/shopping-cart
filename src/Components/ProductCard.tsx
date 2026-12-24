import {type Product} from '../Data/Products';
import Link from "next/link";
import Image from 'next/image';

export default function ProductCard({product} : {product: Product}) {
    return (
              <Link href={`/products/${product.id}`} key={product.id}>
                <div className=" m-2">
                  <Image
                    className="w-full"
                    src={product.Image[0]}
                    alt={product.Title}
                    width={800}
                    height={800}
                  />
                  <h4>{product.Title}</h4>
                </div>
              </Link>
            )}