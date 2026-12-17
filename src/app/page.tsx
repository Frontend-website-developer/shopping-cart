import Image from "next/image";
import Link from "next/link";
import { Products } from "../Data/Products";
import Categories from "../Components/Categories";
import Banner from "../Components/Banner";

export default function HomePage() {
  return (
    <>
      <Banner />
      <section id="center">
        <div className="my-10">
          <h2>New Arrivals</h2>
          <div className="grid grid-cols-4 gap-4">
            {Products.map((item) => (
              <Link href={`/products/${item.id}`} key={item.id}>
                <div className=" m-2">
                  <Image
                    className="w-full"
                    src={item.Image[0]}
                    alt={item.Title}
                    width={800}
                    height={800}
                  />
                  <h4>{item.Title}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="my-10">
        <Categories />
      </div>
    </>
  );
}
