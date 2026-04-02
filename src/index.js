import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { CartProvider } from "./context/CartContext";
import { UIProvider } from "./context/UIContext";
import "./index.css";
import './effects.css'

const root = ReactDOM.createRoot(document.getElementById("root"));
const colors = [
  ['#ff2a6d', '#05d9e8', '#d1f7ff'],
  ['#7f00ff', '#00c6ff', '#f0f'],
  ['#ff512f', '#dd2476', '#ffb347'],
  ['#00f5a0', '#00d9f5', '#a100ff']
];

let i = 0;

setInterval(() => {
  const root = document.documentElement;
  const [c1, c2, c3] = colors[i];

  root.style.setProperty('--c1', c1);
  root.style.setProperty('--c2', c2);
  root.style.setProperty('--c3', c3);

  i = (i + 1) % colors.length;
}, 8000);




root.render(
  <CartProvider>
    <UIProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    </UIProvider>
  </CartProvider>
);
