import React from 'react';

interface HeaderProps {
    title: string;
    searchQuery: string;
    onSearchChange: (query: string) => void;
    onSearchSubmit: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ title, searchQuery, onSearchChange, onSearchSubmit }) => {
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") onSearchSubmit(searchQuery);
    };

    return (
        <div className="header">
            <h1>{title}</h1>
            <div className="search-container">
                <img
                    src="https://cdn-icons-png.flaticon.com/512/622/622669.png"
                    alt="Buscar"
                    className="search-icon"
                />
                <input
                    type="text"
                    placeholder="Buscar series, películas o documentales..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
            </div>
        </div>
    );
};

export default Header;