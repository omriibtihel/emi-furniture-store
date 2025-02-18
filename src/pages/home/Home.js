import React from "react";
import HeroSection from "../../components/heroSection/HeroSection";
import FeaturedProducts from "../../components/featuredProducts/FeaturedProducts";
import Footer from "../../components/footer/Footer";
import CategoryList from "../../components/CategoryList/CategoryList";


const Home = () => {
  return (
    <div className="home">
      <HeroSection />
      <FeaturedProducts />
      <CategoryList/>
      <Footer />
    </div>
  );
};

export default Home;
