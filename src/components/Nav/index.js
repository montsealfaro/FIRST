import "./nav.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";
import { useUI } from "../../context/UIContext";
import ClubControls from "../../ClubControls";

export default function Nav() {
  const { totalItems, setOpen } = useCart();
  const [bump, setBump] = useState(120);
  const { clubMode, setClubMode } = useUI();
  


  useEffect(() => {
    if (totalItems === 0) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 300);
    return () => clearTimeout(t);
  }, [totalItems]);

  const [dark, setDark] = useState(false);
  const toggleTheme = () => {
    document.body.classList.toggle("dark");
    setDark((prev) => !prev);
  };

  const [bpm, setBpm] = useState(120);

  return (
    <div className="bar">
      <div className="barra">
        <div className="navv">
          <nav className="navbar">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link to="/" className="nav-link text" id="title">
                  MySpace!
                </Link>
              </li>

              <li className="nav-item">
                <Link to="/" className="nav-link text">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link to="/products" className="nav-link text">
                  Products
                </Link>
              </li>

              <li className="nav-item">
                <Link to="/contact" className="nav-link text">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Botón carrito */}
      <div className="sidbox">
        <button
        className={`cart-btn ${bump ? "bump" : ""}`}
        onClick={() => setOpen(true)}
      >
        🛒 {totalItems}
      </button>
      </div>

      <button onClick={toggleTheme}>
        {dark ? "☀︎" : "☾"}
      </button>
      <button onClick={() => setClubMode(!clubMode)}>
        🎚 CLUB
      </button>

      <ClubControls bpm={bpm} setBpm={setBpm} mode={clubMode} />


    </div>
  );
}
