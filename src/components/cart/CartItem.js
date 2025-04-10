import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { FaTrash } from "react-icons/fa";

const CartItem = ({ item }) => {
    const { removeFromCart, updateQuantity } = useContext(CartContext);

    return (
        <tr>
            <td>{item.name}</td>
            <td>{item.price.toFixed(2)} €</td>
            <td>
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </td>
            <td>{(item.price * item.quantity).toFixed(2)} €</td>
            <td>
                <button onClick={() => removeFromCart(item.id)}>
                    <FaTrash />
                </button>
            </td>
        </tr>
    );
};

export default CartItem;
