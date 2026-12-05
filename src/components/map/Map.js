import React, { useState } from "react";
import { GoogleMap, useLoadScript, Marker, InfoWindow } from "@react-google-maps/api";
import "./Map.css";

// Clé lue dans le fichier .env (voir .env.example), jamais écrite dans le code
const MAP_API_KEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

// 📌 Configuration de la carte
const mapContainerStyle = {
  width: "100%",
  height: "400px",
  borderRadius: "10px",
};

// 📌 Coordonnées de ton magasin (Paris, France par défaut)
const center = {
  lat: 48.8566, // Latitude de Paris
  lng: 2.3522,  // Longitude de Paris
};

const MapSection = () => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: MAP_API_KEY, // Utilisation de useLoadScript pour éviter l'erreur
  });

  const [selected, setSelected] = useState(null);

  if (!MAP_API_KEY) return <p>Carte indisponible : clé Google Maps non configurée.</p>;
  if (loadError) return <p>Erreur de chargement de la carte</p>;
  if (!isLoaded) return <p>Chargement de la carte...</p>;

  return (
    <section className="map-section">
      <h2 className="section-title">Find Us Here</h2>
      <GoogleMap mapContainerStyle={mapContainerStyle} center={center} zoom={15}>
        {/* Marqueur Personnalisé */}
        <Marker
          position={center}
          icon={{
            url: "/images/marker.png", // 🔹 Vérifie que marker.png est bien dans /public/images/
            scaledSize: new window.google.maps.Size(40, 40),
          }}
          onClick={() => setSelected(center)}
        />

        {/* Popup InfoWindow quand on clique sur le marqueur */}
        {selected && (
          <InfoWindow position={center} onCloseClick={() => setSelected(null)}>
            <div>
              <h3>Our Store</h3>
              <p>123 Luxury Street, Paris, France</p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </section>
  );
};

export default MapSection;
