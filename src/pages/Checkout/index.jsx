import { useState } from "react";
import { useCart } from "../../context/CartContext";
import "./checkout.css";

export default function Checkout() {
  const { items = [], totalPrice = 0, clearCart } = useCart();
  const [status, setStatus] = useState("idle");

  if (!Array.isArray(items)) {
    return <p>Error cargando checkout.</p>;
  }

  if (status === "success") {
    return (
      <section className="checkout success">
        <h2>Gracias ✨</h2>
        <p>Tu compra fue realizada.</p>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="checkout">
        <p>No hay productos en el carrito.</p>
      </section>
    );
  }

  const handleConfirm = () => {
    setStatus("loading");

    setTimeout(() => {
      clearCart();
      setStatus("success");
    }, 1200);
  };

  return (
    <section className="checkout">
      <h2>Checkout</h2>

      <ul className="checkout-list">
        {items.map((item) => (
          <li key={item.id}>
            <span>{item.title}</span>
            <span>
              {item.quantity} × ${item.price}
            </span>
          </li>
        ))}
      </ul>

      <div className="checkout-total">
        <strong>Total</strong>
        <strong>${totalPrice.toFixed(2)}</strong>
      </div>

      <button onClick={handleConfirm} disabled={status === "loading"}>
        {status === "loading" ? "Procesando…" : "Confirmar compra"}
      </button>
    </section>
  );
}
