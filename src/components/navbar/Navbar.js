import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUser, FaShoppingCart, FaSearch, FaAngleDown,
  FaBars, FaTimes, FaFacebook, FaInstagram, FaTwitter
} from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Barre des réseaux sociaux au-dessus */}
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
            <Link to="/panier"><FaShoppingCart /></Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
