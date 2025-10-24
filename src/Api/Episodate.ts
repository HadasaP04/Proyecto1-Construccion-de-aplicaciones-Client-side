const API_BASE_URL = 'https://www.episodate.com/api';

export const getMostPopularShows = async (page: number = 1) => {
  const response = await fetch(`${API_BASE_URL}/most-popular?page=${page}`);
  if (!response.ok) throw new Error("Error al cargar los shows más populares");
  return response.json();
};

// Función para buscar shows por título
export const searchShows = async (query: string) => {
  const response = await fetch(`${API_BASE_URL}/search?q=${query}`);
  if (!response.ok) throw new Error("Error al buscar shows");
  return response.json();
};

// Función para obtener detalles de un show
export const getShowDetails = async (id: string) => {
  const response = await fetch(`${API_BASE_URL}/show-details?q=${id}`);
  if (!response.ok) throw new Error("Error al cargar los detalles del show");
  return response.json();
};