import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { FaTimes, FaPlus, FaMinus } from "react-icons/fa";
import "./CartSidebar.css";
import { useNavigate } from "react-router-dom"; // ✅ à bien mettre ici

const CartSidebar = ({ isOpen, onClose }) => {
    const { cart, removeFromCart, updateQuantity, getTotalPrice } = useContext(CartContext);
    const fraisLivraison = 5.50;
    const navigate = useNavigate();

    return (
        <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
            <div className="cart-header">
                <button className="back-btn" onClick={onClose}>←</button>
                <h3>Mon Panier</h3>
            </div>

            <div className="cart-content">
                {cart.length === 0 ? (
                    <p className="empty-cart">Votre panier est vide.</p>
                ) : (
                    <>
                        <ul className="cart-items">
                            {cart.map((item) => (
                                <li key={item.id} className="cart-item">
                                    <img src={`/images/${item.image}`} alt={item.name} className="cart-img" />
                                    <div className="cart-item-info">
                                        <h4>{item.name}</h4>
                                        <p>{item.desc || "Description non disponible"}</p>
                                        <div className="cart-actions">
                                            <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}><FaMinus /></button>
                                            <span className="qty">{item.quantity}</span>
                                            <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}><FaPlus /></button>
                                        </div>
                                    </div>
                                    <span className="price">
                                        {item.price !== null && item.price !== undefined ? item.price.toFixed(2) : "0.00"} €
                                    </span>
                                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✖</button>
                                </li>
                            ))}
                        </ul>

                        <div className="cart-summary">
                            <h4>Facture</h4>
                            <div className="summary-item"><span>Total panier</span><span>{getTotalPrice()} €</span></div>
                            <div className="summary-item"><span>Frais de livraison</span><span>{fraisLivraison.toFixed(2)} €</span></div>
                            <div className="summary-total"><span>Total</span><span>{(parseFloat(getTotalPrice()) + fraisLivraison).toFixed(2)} €</span></div>
                        </div>

                        <button 
                            className="checkout-btn"
                            onClick={() => {
                                onClose(); // Ferme le sidebar avant de naviguer (optionnel mais conseillé)
                                navigate("/checkout");
                            }}
                        >Confirmer la commande
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default CartSidebar;
