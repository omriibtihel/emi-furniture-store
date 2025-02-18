import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import Shop from "./pages/shop/Shop";
import CartSidebar from "./components/cart/CartSidebar";
import { CartProvider } from "./context/CartContext";

function App() {
    const [isCartOpen, setCartOpen] = useState(false);

    return (
        <CartProvider>
            <Router>
                <Navbar onCartClick={() => setCartOpen(true)} />
                <CartSidebar isOpen={isCartOpen} onClose={() => setCartOpen(false)} />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/boutique" element={<Shop />} />
                </Routes>
            </Router>
        </CartProvider>
    );
}

export default App;
