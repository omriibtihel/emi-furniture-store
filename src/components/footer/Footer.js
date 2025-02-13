import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaEnvelope } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Colonne 1 - Logo et Description */}
        <div className="footer-column">
          <h2 className="footer-logo">EMI</h2>
          <p className="footer-description">
            Votre destination pour des meubles élégants et modernes.
          </p>
        </div>

        {/* Colonne 2 - Navigation */}
        <div className="footer-column">
          <h3>Navigation</h3>
          <ul className="footer-links">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/boutique">Boutique</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Colonne 3 - Contact */}
        <div className="footer-column">
          <h3>Contact</h3>
          <ul className="footer-contact">
            <li><FaEnvelope /> contact@emi.com</li>
            <li>📍  Stah Jabeur Monastir,Tunisie</li>
            <li>📞 +216 22 55 66 77</li>
          </ul>
        </div>

        {/* Colonne 4 - Réseaux sociaux et Newsletter */}
        <div className="footer-column">
          <h3>Suivez-nous</h3>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
          </div>
          <h3>Newsletter</h3>
          <form className="newsletter-form">
            <input type="email" placeholder="Votre email" required />
            <button type="submit">S'inscrire</button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>&copy; 2024 Emi. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;
