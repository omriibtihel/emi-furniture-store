import React, { useState } from "react";
import FilterBar from "../../components/filterBar/FilterBar";
import Footer from "../../components/footer/Footer";
import Pagination from "../../components/pagination/Pagination";
import ProductCard from "../../components/productCard/ProductCard";
import "./Shop.css";
import PagesHeroSection from "../../components/heroSection/PagesHeroSection";


const products = [
    { name: "Syltherine", desc: "Stylish cafe chair", price: " 250 DT", oldPrice: " 350 DT", discount: 30, image: "product1.jpg" },
    { name: "Leviosa", desc: "Stylish cafe chair", price: "260 DT", discount: 50, image: "product2.jpg" },
    { name: "Lolito", desc: "Luxury big sofa", price: "2500 DT", oldPrice: "5000 DT",isNew: true, image: "product3.jpeg" },
    { name: "Respira", desc: "Outdoor bar table and stool", price: "200 DT", isNew: true, image: "img4.jpg" },
    { name: "Grifo", desc: "Minimalist desk", price: "Rp 4.500.000", image: "img5.jpg" },
    { name: "Muggo", desc: "Small coffee table", price: "Rp 1.200.000", image: "img6.jpg" },
    { name: "Pingky", desc: "Modern armchair", price: "Rp 6.500.000", oldPrice: "Rp 8.000.000", discount: 20, image: "img7.jpg" },
    { name: "Potty", desc: "Wooden plant stand", price: "Rp 800.000", isNew: true, image: "img8.jpg" },
    { name: "Nordic", desc: "Scandinavian sofa", price: "Rp 9.000.000", image: "img9.jpg" },
    { name: "Vintage", desc: "Retro wooden chair", price: "Rp 3.000.000", image: "img10.jpg" },
    { name: "Rustic", desc: "Solid wood table", price: "Rp 7.500.000", oldPrice: "Rp 9.500.000", discount: 20, image: "img11.jpg" },
    { name: "Cozy", desc: "Soft fabric sofa", price: "Rp 10.500.000", image: "img12.jpg" },
    { name: "Aurora", desc: "Elegant bed frame", price: "Rp 12.000.000", image: "img13.jpg" },
    { name: "Nebula", desc: "Modern bookshelf", price: "Rp 3.500.000", image: "img14.jpg" },
    { name: "Orion", desc: "Stylish dining table", price: "Rp 8.000.000", image: "img15.jpg" },
    { name: "Luna", desc: "Comfortable lounge chair", price: "Rp 5.000.000", image: "img16.jpg" },
    { name: "Stellar", desc: "Minimalist coffee table", price: "Rp 2.500.000", image: "img17.jpg" },
    { name: "Galaxy", desc: "Modern TV stand", price: "Rp 4.000.000", image: "img18.jpg" },
    { name: "Cosmos", desc: "Elegant wardrobe", price: "Rp 15.000.000", image: "img19.jpg" },
    { name: "Meteor", desc: "Stylish office chair", price: "Rp 2.000.000", image: "img20.jpg" },
];

const Shop = () => {
    const [columns, setColumns] = useState(3);
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 9;

    const handleColumnsChange = (cols) => {
        setColumns(cols);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(products.length / productsPerPage);

    const message = `Affichant ${indexOfFirstProduct + 1}-${indexOfLastProduct} sur ${products.length} résultats`;

    return (
        <div className="shop-container">
            {/* <h2 className="shop-title">Shop</h2> */}
            <PagesHeroSection title="Shop" />
            <FilterBar onColumnsChange={handleColumnsChange} message={message} />

            <div className="products-container" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
                {currentProducts.map((product, index) => (
                    <ProductCard key={index} product={product} />
                ))}
            </div>

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
            />

            <Footer />
        </div>
    );
};

export default Shop;