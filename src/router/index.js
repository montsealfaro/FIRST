
import {BrowserRouter as Router, Routes, Route} from "react-dom";

import Home from "../pages/Home/index.js"
import Products from "../pages/Products/index.js"
import Contact from "../pages/Contact/index.js"
import Checkout from "./pages/Checkout";

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products" element={<Products />} />
  <Route path="/checkout" element={<Checkout />} />
</Routes>
