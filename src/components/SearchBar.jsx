import { useState } from 'react';
import '../styles/components/SearchBar.css';

/**
 * SearchBar Component
 * Allows users to search for weather by city name or city,country
 */
const SearchBar = ({ onSearch, loading }) => {
  const [query, setQuery] = useState('');
  const [localError, setLocalError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocalError('');

    // Validate input
    if (!query.trim()) {
      setLocalError('Please enter a location');
      return;
    }

    // Basic validation - at least 2 characters
    if (query.trim().length < 2) {
      setLocalError('Location must be at least 2 characters');
      return;
    }

    onSearch(query.trim());
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
    setLocalError(''); // Clear error when user types
  };

  return (
    <div className="search-bar-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-wrapper">
          <input
            type="text"
            value={query}
            onChange={handleChange}
            placeholder="Enter city name (e.g., London) or city,country (e.g., London,UK)"
            className="search-input"
            disabled={loading}
          />
          <button
            type="submit"
            className="search-button"
            disabled={loading || !query.trim()}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
        {localError && <div className="error-message">{localError}</div>}
      </form>
    </div>
  );
};

export default SearchBar;
