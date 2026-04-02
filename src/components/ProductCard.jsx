import { useState } from "react";
import { useCart } from "../context/CartContext";
import "./productCard.css";

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();
  const [pulse, setPulse] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    addItem(product);
    setPulse(true);
    setTimeout(() => setPulse(false), 300);
  };

  return (
    <div
      className="card fade-in"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className={`card-image ${pulse ? "pulse" : ""}`}>
        <img src={product.image} alt={product.title} />
      </div>

      <h3>{product.title}</h3>
      <p>${product.price}</p>

      <button className="add-btn" onClick={handleAdd}>
        Agregar
      </button>
    </div>
  );
}
