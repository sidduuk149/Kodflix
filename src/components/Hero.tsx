import { useState, useEffect } from 'react';
import type { MovieDetails } from '../services/omdbApi';
import { getMovieDetails } from '../services/omdbApi';

interface HeroProps {
  movieId?: string;
}

export const Hero = ({ movieId = 'tt0468569' }: HeroProps) => {
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      const data = await getMovieDetails(movieId);
      setMovie(data);
      setLoading(false);
    };
    fetchMovie();
  }, [movieId]);

  if (loading || !movie) {
    return (
      <div className="hero skeleton">
        <div className="hero-content skeleton-content">
          <div className="skeleton-title"></div>
          <div className="skeleton-meta"></div>
          <div className="skeleton-buttons"></div>
          <div className="skeleton-description"></div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="hero"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(20, 20, 20, 0.3) 0%, rgba(20, 20, 20, 0.6) 60%, rgba(20, 20, 20, 1) 100%), url(${movie.Poster !== 'N/A' ? movie.Poster : ''})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center top'
      }}
    >
      <div className="hero-content">
        <h1 className="hero-title">{movie.Title}</h1>
        <div className="hero-meta">
          <span className="hero-rating">{movie.imdbRating} Rating</span>
          <span className="hero-year">{movie.Year}</span>
          <span className="hero-runtime">{movie.Runtime}</span>
        </div>
        <p className="hero-description">{movie.Plot}</p>
        <div className="hero-buttons">
          <button className="hero-btn hero-btn-play">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
            Play
          </button>
          <button className="hero-btn hero-btn-more">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
            </svg>
            More Info
          </button>
        </div>
      </div>
      <div className="hero-fade"></div>
    </div>
  );
};
