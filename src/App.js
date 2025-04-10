import React, { useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import CartSidebar from "./components/cart/CartSidebar";
import Navbar from "./components/navbar/Navbar";
import { CartProvider } from "./context/CartContext";
import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import Shop from "./pages/shop/Shop";
import ContactPage from "./pages/contact/ContactPage";
import Signup from "./pages/signup/Signup";
import Cart from "./pages/cart/Cart";
import Checkout from "./pages/checkout/Checkout";
import Confirmation from "./pages/confirmation/Confirmation";

function App() {
    const [isCartOpen, setCartOpen] = useState(false);

    return (
        <CartProvider> {/* ✅ Ce provider doit englober TOUT le reste */}
            <Router>
                <Navbar onCartClick={() => setCartOpen(true)} />
                <CartSidebar isOpen={isCartOpen} onClose={() => setCartOpen(false)} />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/boutique" element={<Shop />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/compte" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/confirmation" element={<Confirmation />} />
                </Routes>
            </Router>
        </CartProvider>
    );
}

export default App;
