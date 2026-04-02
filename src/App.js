import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import InterNav from "./components/Separador";
import Nav from "./components/Nav";
import Cart from "./components/Cart";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";

import { useUI } from "./context/UIContext"; // 👈 IMPORTANTE

export default function App() {
  const { clubMode } = useUI(); // 👈 ahora sí existe

  useEffect(() => {
    document.body.classList.toggle("club", clubMode);
  }, [clubMode]);

  return (
    <>
      <InterNav />
      <Nav />
      <Cart />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}
