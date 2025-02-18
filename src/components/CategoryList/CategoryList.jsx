import React, { useRef, useEffect, useState } from "react";
import CategoryCard from "./CategoryCard";
import "./CategoryList.css";
import heroImg from "../../assets/images/restaurant.jpg";
import livingImg from "../../assets/images/vivant.jpeg";
import bedroomImg from "../../assets/images/chambre.jpg";
import officeImg from "../../assets/images/bureau.jpg";
import outdoorImg from "../../assets/images/exterieur.jpg";

const categories = [
  { title: "Dining", image: heroImg },
  { title: "Living", image: livingImg },
  { title: "Bedroom", image: bedroomImg },
  { title: "Office", image: officeImg },
  { title: "Outdoor", image: outdoorImg },
];

const CategoryList = () => {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -350 : 350,
        behavior: "smooth",
      });
    }
  };

  // Drag Scroll Logic
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Accélérer le drag
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="category-container">
      <h2 className="section-title">Discover Our Luxury Collections</h2>
      <p className="section-subtitle">Handcrafted furniture for your dream home.</p>

      <div className="scroll-container">
        <button className="scroll-btn left" onClick={() => scroll("left")}>‹</button>
        <div 
          className="category-list" 
          ref={scrollRef} 
          onMouseDown={handleMouseDown} 
          onMouseMove={handleMouseMove} 
          onMouseUp={handleMouseUp} 
          onMouseLeave={handleMouseUp}
        >
          {categories.map((category, index) => (
            <CategoryCard key={index} title={category.title} image={category.image} />
          ))}
        </div>
        <button className="scroll-btn right" onClick={() => scroll("right")}>›</button>
      </div>
    </div>
  );
};

export default CategoryList;
