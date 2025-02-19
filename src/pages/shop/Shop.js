import React, { useState } from "react";
import FilterBar from "../../components/filterBar/FilterBar";
import Footer from "../../components/footer/Footer";
import Pagination from "../../components/pagination/Pagination";
import ProductCard from "../../components/productCard/ProductCard";
import "./Shop.css";
import PagesHeroSection from "../../components/heroSection/PagesHeroSection"

// Fonction pour nettoyer et convertir le prix en nombre
const cleanPrice = (priceString) => {
    if (!priceString) return 0;
    return parseFloat(priceString.replace(/[^\d.]/g, "")) || 0;
};

// Liste des produits avec correction du prix
const products = [
    { id: 1, name: "Syltherine", desc: "Stylish cafe chair", price: cleanPrice("250 DT"), oldPrice: cleanPrice("350 DT"), discount: 30, image: "product1.jpg" },
    { id: 2, name: "Leviosa", desc: "Stylish cafe chair", price: cleanPrice("260 DT"), discount: 50, image: "product2.jpg" },
    { id: 3, name: "Lolito", desc: "Luxury big sofa", price: cleanPrice("2500 DT"), oldPrice: cleanPrice("5000 DT"), isNew: true, image: "product3.jpeg" },
    { id: 4, name: "Respira", desc: "Outdoor bar table and stool", price: cleanPrice("200 DT"), isNew: true, image: "img4.jpg" },
    { id: 5, name: "Grifo", desc: "Minimalist desk", price: cleanPrice("Rp 4.500.000"), image: "img5.jpg" },
    { id: 6, name: "Muggo", desc: "Small coffee table", price: cleanPrice("Rp 1.200.000"), image: "img6.jpg" },
    { id: 7, name: "Pingky", desc: "Modern armchair", price: cleanPrice("Rp 6.500.000"), oldPrice: cleanPrice("Rp 8.000.000"), discount: 20, image: "img7.jpg" },
    { id: 8, name: "Potty", desc: "Wooden plant stand", price: cleanPrice("Rp 800.000"), isNew: true, image: "img8.jpg" },
];

// 🆕 États pour filtrer les produits
const Shop = () => {
    const [columns, setColumns] = useState(3);
    const [currentPage, setCurrentPage] = useState(1);
    const [filter, setFilter] = useState("all");
    const productsPerPage = 9;

    // Filtrer les produits par promo, nouveaux ou tous
    const filteredProducts = products.filter((product) => {
        if (filter === "promo") return product.discount;
        if (filter === "new") return product.isNew;
        return true;
    });

    // Gestion de la pagination
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    const message = `Affichant ${indexOfFirstProduct + 1}-${indexOfLastProduct} sur ${filteredProducts.length} résultats`;

    return (
        <div className="shop-container">
           
            <PagesHeroSection title="Shop" />

            {/* Barre de filtre */}
            <FilterBar onColumnsChange={setColumns} onFilterChange={setFilter} message={message} />

            {/* Produits affichés */}
            <div className="products-container" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
                {currentProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* Pagination */}
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />

            <Footer />
        </div>
    );
};

export default Shop;

