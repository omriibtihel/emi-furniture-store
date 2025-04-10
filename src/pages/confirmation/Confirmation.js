import React from "react";
import { useNavigate } from "react-router-dom";
import "./Confirmation.css";

const Confirmation = () => {
    const navigate = useNavigate();
    const orderNumber = Math.floor(100000 + Math.random() * 900000);
    const today = new Date().toLocaleDateString("fr-FR");

    return (
        <div className="confirmation-container">
            <div className="confirmation-box">
                <div className="svg-checkmark">
                    <svg viewBox="0 0 52 52">
                        <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
                        <path className="checkmark-check" fill="none" d="M14 27l7 7 17-17"/>
                    </svg>
                </div>

                <h1 className="confirmation-title">Commande validée</h1>
                <p className="confirmation-subtitle">
                    Merci pour votre confiance !<br />
                    Nous préparons votre commande.
                </p>

                <div className="confirmation-details">
                    <div><span>Commande #</span> {orderNumber}</div>
                    <div><span>Date</span> {today}</div>
                    <div><span>Statut</span> Confirmée ✅</div>
                </div>

                <button className="confirmation-btn" onClick={() => navigate("/")}>
                    🏠 Retour à l’accueil
                </button>
            </div>
        </div>
    );
};

export default Confirmation;
