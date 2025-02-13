import React from "react";
import { Link } from "react-router-dom";
import "./HeroSection.css"; // ✅ Ensure CSS is correctly imported

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">Transform Your Space with Elegance</h1>
        <p className="hero-description">
          Discover high-end furniture collections crafted <br />
          for sophistication, comfort, and timeless beauty.
        </p>
        <Link to="/boutique" className="hero-button">Discover Now</Link>
      </div>
    </section>
  );
};

export default HeroSection;
