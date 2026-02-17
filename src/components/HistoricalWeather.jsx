import { useState } from 'react';
import WeatherCard from './WeatherCard';
import '../styles/components/HistoricalWeather.css';

/**
 * HistoricalWeather Component
 * Allows users to select a date and fetch historical weather data
 */
const HistoricalWeather = ({ onFetchHistorical, historicalWeather, location, loading }) => {
  const [selectedDate, setSelectedDate] = useState('');

  // Calculate max date (today) and min date (typically 1 year ago or API limit)
  const today = new Date();
  const maxDate = today.toISOString().split('T')[0];
  const minDate = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate())
    .toISOString()
    .split('T')[0];

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  const handleFetch = () => {
    if (!selectedDate) {
      return;
    }
    onFetchHistorical(selectedDate);
  };

  return (
    <div className="historical-weather-container">
      <h2 className="section-title">Historical Weather</h2>
      
      <div className="historical-controls">
        <input
          type="date"
          value={selectedDate}
          onChange={handleDateChange}
          min={minDate}
          max={maxDate}
          className="date-input"
          disabled={loading}
        />
        <button
          onClick={handleFetch}
          disabled={!selectedDate || loading}
          className="fetch-button"
        >
          {loading ? 'Fetching...' : 'Fetch Historical Data'}
        </button>
      </div>

      {historicalWeather && (
        <div className="historical-results">
          <WeatherCard
            weather={historicalWeather}
            location={location}
            title="Historical Weather"
          />
        </div>
      )}
    </div>
  );
};

export default HistoricalWeather;
