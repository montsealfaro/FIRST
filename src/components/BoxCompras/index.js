import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";
import "./style.css";

export default function Products() {
  const [products, setProducts] = useState([]);
  const { addItem } = useCart();

  useEffect(() => {
    // 🔁 mañana esto puede ser una API real
    setProducts([
      { id: 1, title: "Remera", price: 5000 },
      { id: 2, title: "Pantalón", price: 8000 },
    ]);
  }, []);

  return (
    <section>
      <h2>Productos</h2>

      {products.map((p) => (
        <article key={p.id}>
          <h4>{p.title}</h4>
          <p>${p.price}</p>
          <button onClick={() => addItem(p)}>
            Agregar al carrito
          </button>
        </article>
      ))}
    </section>
  );
}
