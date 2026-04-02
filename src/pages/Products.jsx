import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import SkeletonProduct from "../components/SkeletonProduct";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  setLoading(true);

  fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((data) => {
      setTimeout(() => {
        setProducts(data);
        setLoading(false);
      }, 400);
    });
}, []);

  return (
    <section className="products-grid">
      {loading
        ? Array.from({ length: 6 }).map((_, i) => (
            <SkeletonProduct key={i} />
          ))
        : products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
    </section>
  );
}
