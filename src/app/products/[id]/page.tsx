import SingleProduct from "../../../Components/SingleProduct";
import { Products } from "../../../Data/Products";

export function generateStaticParams() {
  return Products.map((product) => ({ id: String(product.id) }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <SingleProduct id={id} />;
}
