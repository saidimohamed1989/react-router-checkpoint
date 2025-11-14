import React, { useEffect, useMemo, useState } from 'react';
import './App.css';
import Filter from './components/Filter';
import MovieList from './components/MovieList';
import NewMovieModal, { createEmptyMovie } from './components/NewMovieModal';
import MovieDetail from './components/MovieDetail';
import { rawMovies } from './data/movies';
import { Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { normalizeYouTube } from './utils/youtube';

const initialMovies = rawMovies.map(({ rate, posterUrl, ...rest }) => ({
  ...rest,
  rating: rate,
  posterURL: posterUrl,
}));

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
  const [newMovie, setNewMovie] = useState(createEmptyMovie);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // selectedMovie is no longer local state — routing will handle selection
  const [visibleCount, setVisibleCount] = useState(4);

  // Memoize filtering so the list re-computes only when dependencies change.
  const filteredMovies = useMemo(() => {
    const normalizedTerm = searchTerm.trim().toLowerCase();
    return movies.filter((movie) => {
      const matchesTitle = movie.title.toLowerCase().includes(normalizedTerm);
      const matchesRating = ratingFilter === '' ? true : movie.rating === ratingFilter;
      return matchesTitle && matchesRating;
    });
  }, [movies, searchTerm, ratingFilter]);

  const displayedMovies = useMemo(
    () => filteredMovies.slice(0, visibleCount),
    [filteredMovies, visibleCount]
  );

  useEffect(() => {
  setVisibleCount(4);
  }, [searchTerm, ratingFilter]);

  const handleModalFieldChange = (name, value) => {
    setNewMovie((previousMovie) => ({
      ...previousMovie,
      [name]: value,
    }));
  };

  const openModal = () => {
    setNewMovie(createEmptyMovie());
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setNewMovie(createEmptyMovie());
  };

  const handleAddMovie = (event) => {
    event.preventDefault();
    if (!newMovie.title.trim() || !newMovie.description.trim() || !newMovie.posterURL.trim()) {
      return;
    }

    const sanitizedRating = Number.isNaN(newMovie.rating) ? 0 : Math.min(Math.max(newMovie.rating, 0), 5);
    const movieToAdd = {
      id: Date.now(),
      title: newMovie.title.trim(),
      description: newMovie.description.trim(),
      posterURL: newMovie.posterURL.trim(),
      rating: sanitizedRating,
      trailer: normalizeYouTube(newMovie.trailer ? newMovie.trailer.trim() : ''),
    };

    setMovies((existingMovies) => [...existingMovies, movieToAdd]);
    closeModal();
  };

  const showMoreMovies = () => {
    setVisibleCount((count) => Math.min(count + 4, filteredMovies.length));
  };
  function Home() {
    return (
      <div className="App">
        <header className="app-header">
          <h1>MOVIES APP</h1>
        </header>

        <Filter
          titleValue={searchTerm}
          ratingValue={ratingFilter}
          onTitleChange={setSearchTerm}
          onRatingChange={setRatingFilter}
        />

        <main className="app-main">
          <section className="new-movie-trigger">
            <button type="button" className="new-movie__trigger-button" onClick={openModal}>
              Ajouter un film
            </button>
          </section>

          <MovieList movies={displayedMovies} />

          {filteredMovies.length > visibleCount && (
            <div className="load-more">
              <button type="button" className="load-more__button" onClick={showMoreMovies}>
                Afficher plus
              </button>
            </div>
          )}
        </main>

        <NewMovieModal
          isOpen={isModalOpen}
          movie={newMovie}
          onFieldChange={handleModalFieldChange}
          onSubmit={handleAddMovie}
          onClose={closeModal}
        />
      </div>
    );
  }

  function MovieDetailWrapper() {
    const { id } = useParams();
    const navigate = useNavigate();
    const movie = movies.find((m) => String(m.id) === String(id));
    if (!movie) {
      return (
        <div className="App">
          <p>Film introuvable.</p>
          <button onClick={() => navigate('/')}>Retour</button>
        </div>
      );
    }

    return <MovieDetail movie={movie} onBack={() => navigate('/')} />;
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movies/:id" element={<MovieDetailWrapper />} />
    </Routes>
  );
}

export default App;
