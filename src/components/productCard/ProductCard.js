import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <img src={`/images/${product.image}`} alt={product.name} className="product-image" />
            {product.discount && <span className="discount-badge">-{product.discount}%</span>}
            {product.isNew && <span className="new-badge">New</span>}
            <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-desc">{product.desc}</p>
                <div className="price-container">
                    <span className="product-price">{product.price}</span>
                    {product.oldPrice && <span className="old-price">{product.oldPrice}</span>}
                </div>
                <button className="product-button">Add to Cart</button>
            </div>
        </div>
    );
};

export default ProductCard;