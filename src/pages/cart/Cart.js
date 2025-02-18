import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import CartItem from "../../components/cart/CartItem";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
    const { cart, getTotalPrice } = useContext(CartContext);
    const navigate = useNavigate();

    return (
        <div className="cart-container">
            <h2 className="cart-title">🛒 Votre Panier</h2>
            
            {cart.length === 0 ? (
                <div className="empty-cart">
                    <h4>Votre panier est vide !</h4>
                    <button className="btn btn-primary" onClick={() => navigate("/boutique")}>
                        Continuer mes achats
                    </button>
                </div>
            ) : (
                <>
                    <table className="cart-table">
                        <thead>
                            <tr>
                                <th>Produit</th>
                                <th>Prix</th>
                                <th>Quantité</th>
                                <th>Total</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cart.map((item) => (
                                <CartItem key={item.id} item={item} />
                            ))}
                        </tbody>
                    </table>

                    <div className="cart-summary">
                        <h4>Total: <span>{getTotalPrice()} €</span></h4>
                        <button className="btn btn-success" onClick={() => navigate("/checkout")}>
                            Passer la commande
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;
