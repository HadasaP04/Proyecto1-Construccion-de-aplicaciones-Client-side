/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { getMostPopularShows, searchShows } from "../Api/Episodate";
import ShowCard from "../Components/ShowCard";
import Pagination from "../Components/Pagination";
import Header from "../Components/Header"; 

export const Home: React.FC<{ onSelectShow: (id: number) => void }> = ({ onSelectShow }) => {
  const [shows, setShows] = useState<any[]>([]);
  const [allShows, setAllShows] = useState<any[]>([]); 
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<"home" | "cartelera" | "search">("home");
  const [isLoading, setIsLoading] = useState(false);

  const fetchShows = async (page = 1, isSearch = false, query = "") => {
    setIsLoading(true);
    setError(null);
    try {
      let data;
      if (isSearch && query) {
        data = await searchShows(query);
      } else {
        data = await getMostPopularShows(page);
      }

      const fetchedShows = data.tv_shows || [];
      setAllShows(fetchedShows); 
      setTotalPages(isSearch ? 1 : data.pages || 1);
      
      applyView(fetchedShows, activeCategory); 

      if (fetchedShows.length === 0 && !error) {
         setError(
            query ? `No se encontraron resultados para "${query}".` : "No hay contenido disponible en este momento."
          );
      }
    } catch (err) {
      console.error(err);
      setError("Contenido no disponible. Ocurrió un error al cargar los datos.");
      setShows([]);
      setAllShows([]);
    } finally {
      setIsLoading(false);
    }
  };

  const applyView = (showsList: any[], category: "home" | "cartelera" | "search") => {
      if (category === "cartelera") {
        setShows(showsList);
      } else {
        setShows(showsList);
      }
    }

  useEffect(() => {
    if (!searchQuery) {
        fetchShows(currentPage);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, activeCategory]);

  const handleCategoryClick = (category: "home" | "cartelera" | "search") => {
    setSearchQuery("");
    setCurrentPage(1);
    setActiveCategory(category);

    if (category !== activeCategory) {
        fetchShows(1, false, "");
    } else {
        applyView(allShows, category);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setActiveCategory("search");
    setCurrentPage(1);
    if (query) {
      fetchShows(1, true, query);
    } else {
      handleCategoryClick("home");
    }
  };

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredShow = allShows.length > 0 ? allShows[0] : null;

  const homeRows = [
    { title: "Novedades y Relevantes", list: allShows.slice(1, 13) }, 
    { title: "Podrían Gustarte", list: allShows.slice(13, 25) },
  ];
  
  const scrollCarousel = (id: string, direction: 'left' | 'right') => {
    const container = document.getElementById(id);
    if (container) {
      const scrollAmount = direction === 'left' ? -300 : 300; 
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="App">
      
      <Header
        title="Spotlight TV"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearch}
      />

      <div className="categories-bar">
        <button
          className={activeCategory === "home" ? "active" : ""}
          onClick={() => handleCategoryClick("home")}
        >
          Inicio
        </button>
        <button
          className={activeCategory === "cartelera" ? "active" : ""}
          onClick={() => handleCategoryClick("cartelera")}
        >
          Cartelera
        </button>
      </div>

      {isLoading && <div className="loading-message">Cargando contenido...</div>}
      {error && <div className="error-message">{error}</div>}

      {/* ======================================= */}
      {/* 🧭 VISTA INICIO (HOME) */}
      {/* ======================================= */}
      {(activeCategory === "home" || activeCategory === "search") && !isLoading && !error && (
        <div className="home-content">
          
          {activeCategory === "home" && featuredShow && (
            <div
              className="featured-hero"
              style={{ backgroundImage: `url(${featuredShow.image_thumbnail_path})` }}
            >
              <div className="hero-overlay">
                <div className="hero-left">
                  <h2 className="hero-title">{featuredShow.name}</h2>
                  <p className="hero-description">
                    {featuredShow.name} es la serie más vista en este momento. Descubre qué la hace tan popular.
                  </p>
                  <div className="hero-actions">
                      <button className="play-button" onClick={() => onSelectShow(featuredShow.id)}>
                        ▶ Reproducir
                      </button>
                      <button className="info-button" onClick={() => onSelectShow(featuredShow.id)}>
                        Descripción
                      </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeCategory === "home" && (
            <div className="rows-wrapper">
              {homeRows.map((row, index) => (
                <div key={index} className="carousel-section">
                  <div className="carousel-header">
                    <h3 className="carousel-title">{row.title}</h3>
                    <div className="carousel-controls">
                      <button className="carousel-btn" onClick={() => scrollCarousel(`carousel-${index}`, 'left')}>
                        &lt;
                      </button>
                      <button className="carousel-btn" onClick={() => scrollCarousel(`carousel-${index}`, 'right')}>
                        &gt;
                      </button>
                    </div>
                  </div>
                  <div id={`carousel-${index}`} className="carousel-container">
                    {row.list.map((show) => (
                      <div key={show.id} className="carousel-item" onClick={() => onSelectShow(show.id)}>
                        <img src={show.image_thumbnail_path} alt={show.name} />
                        <div className="carousel-item-title">{show.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeCategory === "home" && (
            <div className="cta-banner">
              <p>¿Quieres ver más contenido? ¡Entra a Cartelera!</p>
            </div>
          )}

          {activeCategory === "search" && shows.length > 0 && (
            <>
              <h2 className="section-title">Resultados para "{searchQuery}"</h2>
              <div className="shows-list">
                {shows.map((show) => (
                  <ShowCard
                    key={show.id}
                    id={show.id}
                    name={show.name}
                    summary={show.name}
                    image={show.image_thumbnail_path} 
                    onClick={onSelectShow}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* ======================================= */}
      {/* 🧭 VISTA CARTELERA */}
      {/* ======================================= */}
      {activeCategory === "cartelera" && !isLoading && !error && (
        <div className="home-content">
         <h2 className="section-title">Todos los titulares</h2>
              <div className="shows-list">
                {shows.map((show) => (
                <ShowCard
                  key={show.id}
                  id={show.id}
                  name={show.name}
                  image={show.image_thumbnail_path || "/images/default-show.jpg"} // placeholder local
                  summary={show.summary || show.name}
                  onClick={onSelectShow}
                />
                ))}
              </div>

          {totalPages > 1 && (
            <div className="pagination">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;