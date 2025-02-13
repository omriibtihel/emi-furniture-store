import React from "react";
import HeroSection from "../../components/heroSection/HeroSection";
import FeaturedProducts from "../../components/featuredProducts/FeaturedProducts";
import MapSection from "../../components/map/Map"; // ✅ Ajoute la carte ici
import Footer from "../../components/footer/Footer";

const Home = () => {
  return (
    <div className="home">
      <HeroSection />
      <FeaturedProducts />
      <MapSection /> {/* ✅ Ajoute la carte ici */}
      <Footer />
    </div>
  );
};

export default Home;
