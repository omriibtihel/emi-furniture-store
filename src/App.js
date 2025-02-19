import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import Shop from "./pages/shop/Shop";
import ContactPage from "./pages/contact/ContactPage";


function App() {
    return (
        <Router>
            <div className="app-container">  {/* Ajout du conteneur avec padding */}
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/boutique" element={<Shop />} />
                    <Route path="/contact" element={<ContactPage />} />

                </Routes>
            </div>
        </Router>
    );
}

export default App;
