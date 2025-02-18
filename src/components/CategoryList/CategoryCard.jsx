import React, { useEffect, useState, useRef } from "react";
import "./CategoryCard.css";

const CategoryCard = ({ title, image }) => {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) observer.unobserve(cardRef.current);
    };
  }, []);

  return (
    <div className={`category-card ${isVisible ? "visible" : ""}`} ref={cardRef}>
      <div className="image-container">
        <img src={image} alt={title} className="category-image" />
        <div className="overlay"></div>
      </div>
      <h3 className="category-title">{title}</h3>
    </div>
  );
};

export default CategoryCard;
