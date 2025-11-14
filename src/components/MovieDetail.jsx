import React from 'react';
import { normalizeYouTube } from '../utils/youtube';

const MovieDetail = ({ movie, onBack }) => {
  if (!movie) return null;

  return (
    <div className="movie-detail">
      <button className="movie-detail__back" onClick={onBack}>&larr; Retour</button>
      <div className="movie-detail__inner">
        <div className="movie-detail__poster">
          <img src={movie.posterURL} alt={`${movie.title} poster`} />
        </div>
        <div className="movie-detail__info">
          <h2>{movie.title}</h2>
          <p className="movie-detail__description">{movie.description}</p>
          {movie.trailer ? (
            <div className="movie-detail__trailer">
              <iframe
                title={`${movie.title} trailer`}
                src={normalizeYouTube(movie.trailer)}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
