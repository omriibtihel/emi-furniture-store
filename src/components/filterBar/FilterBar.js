import React, { useState, useEffect } from 'react';
import './FilterBar.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const FilterBar = ({ onColumnsChange, message }) => {
    const [sortBy, setSortBy] = useState('price-asc');
    const [showCount, setShowCount] = useState(3);

    useEffect(() => {
        onColumnsChange(showCount);
    }, [showCount, onColumnsChange]);

    const handleSortChange = (event) => {
        const newSortBy = event.target.value;
        setSortBy(newSortBy);
    };

    const handleShowCountChange = (event) => {
        const newShowCount = parseInt(event.target.value, 10);
        if (!isNaN(newShowCount) && newShowCount > 0) {
            setShowCount(newShowCount);
        }
    };

    return (
        <div className="filter-bar">
            <div className="filter-left">
                <button className="filter-button">
                    <i className="fas fa-filter filter-icon"></i> Filtres
                </button>
                <span className="filter-message">{message}</span>
            </div>
            <div className="filter-right">
                <span>Trier par</span>
                <select className="sort-select" value={sortBy} onChange={handleSortChange}>
                    <option value="price-asc">Prix croissant</option>
                    <option value="price-desc">Prix décroissant</option>
                    <option value="name-asc">Nom croissant</option>
                    <option value="name-desc">Nom décroissant</option>
                </select>
                <span>Afficher</span>
                <input
                    type="number"
                    className="show-input"
                    value={showCount}
                    onChange={handleShowCountChange}
                    min="1"
                />
            </div>
        </div>
    );
};

export default FilterBar;