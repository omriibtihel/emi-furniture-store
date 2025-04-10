import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Checkout.css";

const Checkout = () => {
    const { cart, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useContext(CartContext);
    const fraisLivraison = 5.5;
    const navigate = useNavigate();

    const handleConfirm = () => {
        clearCart(); // Vider le panier
        navigate("/confirmation"); // Aller à la page de confirmation
    };
    

    return (
        <div className="checkout-container">
            <motion.div
                className="checkout-card form"
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
              <h2>🧾 Informations client</h2>
                <p className="form-desc">Remplissez vos informations pour finaliser votre commande</p>
                <form className="checkout-form">
                    <div className="form-group">
                        <i className="fa fa-user"></i>
                        <input type="text" required />
                        <label>Nom complet</label>
                    </div>
                    <div className="form-group">
                        <i className="fa fa-envelope"></i>
                        <input type="email" required />
                        <label>Email</label>
                    </div>
                    <div className="form-group">
                        <i className="fa fa-map-marker-alt"></i>
                        <input type="text" required />
                        <label>Adresse de livraison</label>
                    </div>
                    <div className="form-group">
                        <i className="fa fa-phone"></i>
                        <input type="tel" required />
                        <label>Téléphone</label>
                    </div>
                </form>

                <button className="btn-confirm" onClick={handleConfirm}>Confirmer la commande</button>
            </motion.div>

            <motion.div
                className="checkout-card recap"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <h2>🛒 Mon panier</h2>
                {cart.length === 0 ? (
                    <p>Votre panier est vide.</p>
                ) : (
                    <>
                        <ul className="cart-list">
                            {cart.map(item => (
                                <li key={item.id} className="cart-item">
                                    <img src={`/images/${item.image}`} alt={item.name} />
                                    <div className="item-info">
                                        <h4>{item.name}</h4>
                                        <p>{item.desc || "Sans description."}</p>
                                        <div className="qty">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><FaMinus /></button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><FaPlus /></button>
                                        </div>
                                        <p className="item-price">{(item.price * item.quantity).toFixed(2)} €</p>
                                    </div>
                                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}><FaTrash /></button>
                                </li>
                            ))}
                        </ul>

                        <div className="summary">
                            <div><span>Sous-total</span><span>{getTotalPrice().toFixed(2)} €</span></div>
                            <div><span>Livraison</span><span>{fraisLivraison.toFixed(2)} €</span></div>
                            <div className="total"><strong>Total</strong><strong>{(getTotalPrice() + fraisLivraison).toFixed(2)} €</strong></div>
                        </div>
                    </>
                )}
            </motion.div>
        </div>
    );
};

export default Checkout;
