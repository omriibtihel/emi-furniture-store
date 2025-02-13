import React, { useEffect, useState } from "react";
import "./FeaturedProducts.css";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Simulated API call for featured products
    setProducts([
      { id: 1, name: "Elegant Lounge Chair", price: "€299", image: "/images/chair.jpg" },
      { id: 2, name: "Minimalist Wooden Table", price: "€499", image: "/images/table.jpg" },
      { id: 3, name: "Luxury Sofa Set", price: "€999", image: "/images/sofa.jpg" },
      { id: 4, name: "Stylish Floor Lamp", price: "€129", image: "/images/lamp.jpg" },
    ]);
  }, []);

  return (
    <section className="featured-products">
      <h2 className="section-title">Discover Our Featured Collection</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-price">{product.price}</p>
              <button className="product-button">View Details</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
