import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import plusSfx from "../../assets/sounds/plus.mp3";
import minusSfx from "../../assets/sounds/minus.mp3";
import deleteSfx from "../../assets/sounds/delete.mp3";
import openSfx from "../../assets/sounds/open.mp3";
import { useSound } from "../../hooks/useSound";

import "./style.css";

export default function Cart() {
  
  const {
    items,
    addItem,
    decreaseItem,
    removeItem,
    totalPrice,
    open,
    setOpen,
  } = useCart();

  const navigate = useNavigate();

  // 🔊 Beat del carrito
  const [beat, setBeat] = useState(false);

  // 🎚️ Animaciones + / −
  const [anim, setAnim] = useState({ id: null, type: null });

  const playPlus = useSound(plusSfx, 0.25);
  const playMinus = useSound(minusSfx, 0.25);
  const playDelete = useSound(deleteSfx, 0.35);
  const playOpen = useSound(openSfx, 0.2);

  useEffect(() => {
    if (!open) return;

    const bpm = 110;
    const interval = (60 / bpm) * 1000;

    const pulse = setInterval(() => {
      setBeat(true);
      setTimeout(() => setBeat(false), 120);
    }, interval);

    return () => clearInterval(pulse);
  }, [open]);

  useEffect(() => {
  if (open) playOpen();
  }, [open]);

  const triggerAnim = (id, type) => {
    setAnim({ id, type });
    setTimeout(() => setAnim({ id: null, type: null }), 200);
  };

  // 🫀 BPM loop (DESPUÉS de tener open)
  useEffect(() => {
    if (!open) return;

    const bpm = 110;
    const interval = (60 / bpm) * 1000;

    const pulse = setInterval(() => {
      setBeat(true);
      setTimeout(() => setBeat(false), 120);
    }, interval);

    return () => clearInterval(pulse);
  }, [open]);

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="cart-overlay"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Cart */}
      <aside className={`cart ${open ? "open" : ""} ${beat ? "beat" : ""}`}>
        <header className="cart-header">
          <h3>Carrito</h3>
          <button className="close" onClick={() => setOpen(false)}>
            ✕
          </button>
        </header>

        {items.length === 0 ? (
          <p className="empty">El carrito está vacío</p>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.image} alt={item.title} />

                  <div className="info">
                    <span className="title">{item.title}</span>
                    <span className="price">${item.price}</span>

                    <div className="controls">
                      <button
                        className={`btn minus ${
                          anim.id === item.id && anim.type === "minus"
                            ? "glitch-minus"
                            : ""
                        }`}
                        onClick={() => {
                          decreaseItem(item.id);
                          triggerAnim(item.id, "minus");
                        }}
                      >
                        −
                      </button>

                      <span
                        className={`qty ${
                          anim.id === item.id ? "qty-glitch" : ""
                        }`}
                      >
                        {item.quantity}
                      </span>

                      <button
                        className={`btn plus ${
                          anim.id === item.id && anim.type === "plus"
                            ? "glitch-plus"
                            : ""
                        }`}
                        onClick={() => {
                          addItem(item);
                          triggerAnim(item.id, "plus");
                        }}
                      >
                        +
                      </button>

                      <button
                        className="delete"
                        onClick={() => removeItem(item.id)}
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-total">
              <strong>Total</strong>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>

            <button
              className="checkout-btn"
              onClick={() => {
                setOpen(false);
                navigate("/checkout");
              }}
            >
              Finalizar compra
            </button>
          </>
        )}
      </aside>
    </>
  );
}
