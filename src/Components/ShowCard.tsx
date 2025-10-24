/* Components/ShowCard.tsx */

import React from 'react';

interface ShowCardProps {
    id: number;
    name: string;
    image: string; 
    summary: string;
    onClick: (id: number) => void;
}

const PLACEHOLDER_IMAGE = "https://via.placeholder.com/250x350/111111/FFFFFF?text=Spotlight+TV"; 

const ShowCard: React.FC<ShowCardProps> = ({ id, name, image, onClick }) => {

    let imageUrl = image;
    if (imageUrl && imageUrl.startsWith('//')) {
        imageUrl = 'https:' + imageUrl; 
    } 
    else if (!imageUrl) {
        imageUrl = PLACEHOLDER_IMAGE; 
    }
    
    return (
        <div className="tv-show-card" onClick={() => onClick(id)}>
            <img
                src={imageUrl} 
                alt={name}
                loading="lazy"
                onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = PLACEHOLDER_IMAGE;
                }}
            />
            <h3>{name}</h3> 
        </div>
    );
};

export default ShowCard;