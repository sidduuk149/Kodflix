import { useState } from 'react';
import type { Movie, MovieDetails } from '../services/omdbApi';
import { getMovieDetails } from '../services/omdbApi';

interface MovieCardProps {
  movie: Movie;
}

export const MovieCard = ({ movie }: MovieCardProps) => {
  const [details, setDetails] = useState<MovieDetails | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleMouseEnter = async () => {
    setIsHovered(true);
    if (!details) {
      const movieDetails = await getMovieDetails(movie.imdbID);
      setDetails(movieDetails);
    }
  };

  const handleClick = async () => {
    if (!details) {
      const movieDetails = await getMovieDetails(movie.imdbID);
      setDetails(movieDetails);
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <div
        className="movie-card"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
      >
        <div className="movie-card-image-container">
          <img
            src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-movie.png'}
            alt={movie.Title}
            className="movie-card-image"
            loading="lazy"
          />
          {isHovered && (
            <div className="movie-card-overlay">
              <div className="movie-card-actions">
                <button className="action-btn play-btn">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
                <button className="action-btn add-btn">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                  </svg>
                </button>
                <button className="action-btn like-btn">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </button>
              </div>
              <div className="movie-card-info">
                <h4 className="movie-title">{movie.Title}</h4>
                <div className="movie-meta">
                  <span className="match-score">{details?.imdbRating ? `${details.imdbRating}% Match` : '98% Match'}</span>
                  <span className="age-rating">{details?.Runtime || '2h 15m'}</span>
                  <span className="year">{movie.Year}</span>
                </div>
                <div className="movie-genres">
                  {details?.Genre?.split(', ').slice(0, 3).map((genre, index) => (
                    <span key={index} className="genre-tag">{genre}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {showModal && details && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-header" style={{
              backgroundImage: `linear-gradient(to bottom, rgba(20, 20, 20, 0.3), rgba(20, 20, 20, 1)), url(${details.Poster !== 'N/A' ? details.Poster : ''})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}>
              <div className="modal-header-content">
                <h2 className="modal-title">{details.Title}</h2>
                <div className="modal-actions">
                  <button className="modal-play-btn">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Play
                  </button>
                  <button className="modal-action-btn">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                    </svg>
                  </button>
                  <button className="modal-action-btn">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="modal-body">
              <div className="modal-meta">
                <span className="modal-rating">{details.imdbRating} Rating</span>
                <span className="modal-year">{details.Year}</span>
                <span className="modal-runtime">{details.Runtime}</span>
              </div>
              <p className="modal-plot">{details.Plot}</p>
              <div className="modal-details">
                <p><strong>Genre:</strong> {details.Genre}</p>
                <p><strong>Director:</strong> {details.Director}</p>
                <p><strong>Cast:</strong> {details.Actors}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
