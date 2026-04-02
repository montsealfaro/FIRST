import { useEffect, useState } from "react";
import { startClubMode, stopClubMode, setBPM } from "./club";

import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Cart from "./components/Cart";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Contact from "./pages/Contact";


export default function App() {
  const [mode, setMode] = useState("night");
  const [bpm, setBpm] = useState(120);

  useEffect(() => {
    document.body.className = mode;

    if (mode === "club") {
      startClubMode();
    } else {
      stopClubMode();
    }

    return () => stopClubMode();
  }, [mode]);

  useEffect(() => {
    setBPM(bpm);
  }, [bpm]);

  return (
    <>
      <Nav
        setMode={setMode}
        mode={mode}
        bpm={bpm}
        setBpm={setBpm}
      />
      <Cart />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}





      