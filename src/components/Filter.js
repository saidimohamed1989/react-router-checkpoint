import React from 'react';

const Filter = ({ titleValue, ratingValue, onTitleChange, onRatingChange }) => {
  const handleStarClick = (value) => {
    if (ratingValue === value) {
      onRatingChange('');
    } else {
      onRatingChange(value);
    }
  };

  const handleClearRating = () => {
    onRatingChange('');
  };

  return (
    <section className="filters">
      <div className="filters__field">
        <label htmlFor="titleFilter">Titre</label>
        <input
          id="titleFilter"
          type="text"
          value={titleValue}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder="Rechercher par titre"
        />
      </div>
      <div className="filters__field">
        <span>Note exacte</span>
        <div className="filters__stars" role="radiogroup" aria-label="Filtrer par note exacte">
          {Array.from({ length: 5 }, (_, index) => {
            const starValue = index + 1;
            const isActive = ratingValue >= starValue;
            return (
              <button
                key={starValue}
                type="button"
                className={`filters__star${isActive ? ' filters__star--active' : ''}`}
                aria-pressed={isActive}
                onClick={() => handleStarClick(starValue)}
                title={`Filtrer par ${starValue} etoile${starValue > 1 ? 's' : ''}`}
              >
                ★
              </button>
            );
          })}
        </div>
        <button type="button" className="filters__clear" onClick={handleClearRating} disabled={ratingValue === ''}>
          Effacer la note
        </button>
      </div>
    </section>
  );
};

export default Filter;
