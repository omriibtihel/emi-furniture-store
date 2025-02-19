import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import {
  FaUser, FaShoppingCart, FaSearch, FaAngleDown,
  FaBars, FaTimes, FaFacebook, FaInstagram, FaTwitter
} from "react-icons/fa";
import { CartContext } from "../../context/CartContext";
import "./Navbar.css";

const Navbar = ({ onCartClick }) => {
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cart } = useContext(CartContext);

  // Calcul du nombre total d'articles dans le panier
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      {/* Barre des réseaux sociaux */}
      <div className="social-bar">
        <div className="social-container">
          <div className="social-text">Suivez-nous :</div>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
          </div>
        </div>
      </div>

      {/* Navbar principale */}
      <nav className="navbar">
        <div className="navbar-container">
          {/* LOGO */}
          <div className="logo">
            <Link to="/">EMI</Link>
          </div>

          {/* MENU BURGER (MOBILE) */}
          <div className="burger-menu" onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </div>

          {/* MENU PRINCIPAL */}
          <ul className={`nav-links ${isMobileMenuOpen ? "open" : ""}`}>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/boutique">Boutique</Link></li>

            {/* MENU DÉROULANT */}
            <li 
              className="dropdown"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <span className="dropdown-toggle">
                Catégories <FaAngleDown />
              </span>
              {isDropdownOpen && (
                <ul className="dropdown-menu">
                  <li><Link to="/category/chairs">Chaises</Link></li>
                  <li><Link to="/category/tables">Tables</Link></li>
                  <li><Link to="/category/lights">Luminaires</Link></li>
                </ul>
              )}
            </li>

            <li><Link to="/offres">Offres</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>

          {/* ICONES UTILISATEUR */}
          <div className="nav-icons">
            <Link to="/search"><FaSearch /></Link>
            <Link to="/compte"><FaUser /></Link>
            
            {/* Bouton panier avec compteur */}
            <button className="cart-icon" onClick={onCartClick}>
              <FaShoppingCart />
              {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
