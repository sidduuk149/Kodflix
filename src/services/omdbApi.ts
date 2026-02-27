const API_KEY = '53fe706f';
const BASE_URL = 'https://www.omdbapi.com/';

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
}

export interface MovieDetails extends Movie {
  Plot: string;
  Genre: string;
  Director: string;
  Actors: string;
  imdbRating: string;
  Runtime: string;
  Released: string;
}

export interface SearchResponse {
  Search: Movie[];
  totalResults: string;
  Response: string;
}

export const searchMovies = async (query: string): Promise<Movie[]> => {
  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`);
    const data: SearchResponse = await response.json();
    
    if (data.Response === 'True' && data.Search) {
      return data.Search;
    }
    return [];
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  }
};

export const getMovieDetails = async (imdbID: string): Promise<MovieDetails | null> => {
  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${imdbID}`);
    const data = await response.json();
    
    if (data.Response === 'True') {
      return data as MovieDetails;
    }
    return null;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

// Predefined search queries for different categories
export const CATEGORIES = [
  { title: 'Trending Now', query: 'action' },
  { title: 'Popular Movies', query: 'marvel' },
  { title: 'Top Rated', query: 'star wars' },
  { title: 'New Releases', query: '2024' },
  { title: 'Comedy', query: 'comedy' },
  { title: 'Drama', query: 'drama' },
];
