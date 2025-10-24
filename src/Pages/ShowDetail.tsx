import React, { useEffect, useState } from "react";
import { getShowDetails } from "../Api/Episodate"; 

interface ShowDetailsData {
  name: string;
  description?: string;
  image_path: string;
  rating?: string;
  genres?: string[];
  start_date?: string;
  status?: string;
  country?: string;
  episodes?: Array<{ season: number }>;
}

const getFullCountryName = (code: string | undefined): string => {
    if (!code) return 'No especificado';
    const countries: { [key: string]: string } = {
        'US': 'Estados Unidos',
        'GB': 'Reino Unido',
        'CA': 'Canadá',
        'AU': 'Australia',
        'JP': 'Japón',
        'KR': 'Corea del Sur',
        'ES': 'España',
        'DE': 'Alemania',
        'FR': 'Francia',
    };
    return countries[code.toUpperCase()] || code;
};


const ShowDetail: React.FC<{ showId: number; onBack: () => void }> = ({ showId, onBack }) => {

  const [details, setDetails] = useState<ShowDetailsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetails = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await getShowDetails(showId.toString()); 
        setDetails(response.tvShow);
      } catch (err) {
        console.error(err);
        setError("Lo sentimos, no pudimos cargar los detalles de este show.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetails();
  }, [showId]);

  if (isLoading) {
    return <div className="detail-loading">Cargando detalles...</div>;
  }

  if (error || !details) {
    return (
     <div className="show-detail-container">
            <button className="back-button" onClick={onBack}>
                ← Volver a la Lista
            </button>
        </div>
    );
  }
  

  const description = details.description ? details.description.replace(/<[^>]*>?/gm, '') : 'Descripción no disponible.';

  const seasonsMap = new Map<number, number>(); 
  if (details.episodes) {
      details.episodes.forEach(ep => {
          const seasonNum = ep.season;
          seasonsMap.set(seasonNum, (seasonsMap.get(seasonNum) || 0) + 1);
      });
  }

  const seasonsList = Array.from(seasonsMap.keys()).sort((a, b) => a - b);

  const fullCountry = getFullCountryName(details.country);

  return (
    <div className="show-detail-container">
      <button onClick={onBack} className="back-button">← Volver a la Lista</button>
      
      <div className="detail-header-section" style={{ backgroundImage: `url(${details.image_path})` }}>
        <div className="detail-header-overlay">
          <h2>{details.name}</h2>
          <p className="detail-rating">⭐ {details.rating || 'N/A'}</p>
        </div>
      </div>

      <div className="detail-content-wrapper">

        <div className="detail-info-box">
          
          <div className="detail-genres">
            <span className="info-title">Géneros:</span>
            <div className="genre-tags">
              {(details.genres && details.genres.length > 0) ? 
                details.genres.map((genre) => (
                  <span key={genre} className="tag">{genre}</span>
                ))
              : <span className="tag-na">No especificado</span>}
            </div>
          </div>
          
          <div className="detail-meta">
            <p><span className="info-title">Fecha de Inicio:</span> {details.start_date || 'N/A'}</p>
            <p><span className="info-title">Estado:</span> {details.status || 'N/A'}</p>
            <p><span className="info-title">País de Origen:</span> {fullCountry}</p>
          </div>

          <div className="detail-description">
            <span className="info-title">Sinopsis:</span>
            <p>{description}</p>
            <small className="translation-note">
                *La descripción se muestra en su idioma original (generalmente inglés) ya que la API no proporciona traducción.
            </small>
          </div>
        </div>

        <div className="detail-extra-box">
          
          <div className="detail-seasons">
            <span className="info-title">Temporadas ({seasonsList.length}):</span>
            <ul className="seasons-list">
              {seasonsList.length > 0 ? (
                seasonsList.map((seasonNum) => (
                  <li key={seasonNum}>
                      Temporada {seasonNum} - ({seasonsMap.get(seasonNum)} episodios)
                  </li>
                ))
              ) : (
                <li>Información de episodios no disponible.</li>
              )}
            </ul>
          </div>
          
         <div className="detail-trailer-placeholder">
            <span className="info-title">Tráiler:</span>
            <div className="trailer-box">
              <iframe
                width="100%"
                height="315"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                title="Tráiler del show"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>  
        </div>
      </div>
    </div>
  );
};

export default ShowDetail;