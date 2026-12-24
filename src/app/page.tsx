"use client";

import Image from "next/image";
import Link from "next/link";
import { Products } from "../Data/Products";
import Categories from "../Components/Categories";
import Banner from "../Components/Banner";
import {useEffect} from "react";
import CartPage from "./cart/page";
import ProductCard from "../Components/ProductCard";

export default function HomePage() {

  useEffect(() => {
<CartPage />}, []);
  return (
    <>
      <Banner />
      <section id="center">
        <div className="my-10">
          <h2>New Arrivals</h2>
          <div className="grid grid-cols-2 md:grid md:grid-cols-4 gap-4">
            {Products.map((item) => (
              <ProductCard type={item.id} product={item} />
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
