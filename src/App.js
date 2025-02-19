import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import Shop from "./pages/shop/Shop";
import Login from "./pages/login/Login";
import Signup from "./pages/signup/Signup";

function App() {
    return (
        <Router>
            <div className="app-container">  {/* Ajout du conteneur avec padding */}
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/boutique" element={<Shop />} />
                    <Route path="/compte" element={<Login />} />
                    <Route path="/signup" element={<Signup />} /> 
                </Routes>
            </div>
        </Router>
    );
}

export default App;
