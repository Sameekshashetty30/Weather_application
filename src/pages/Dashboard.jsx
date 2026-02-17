import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import HistoricalWeather from '../components/HistoricalWeather';
import ReportView from '../components/ReportView';
import { useWeather } from '../hooks/useWeather';
import '../styles/pages/Dashboard.css';

/**
 * Dashboard Page Component
 * Main page that orchestrates all weather features
 */
const Dashboard = () => {
  const {
    loading,
    error,
    currentWeather,
    historicalWeather,
    location,
    historicalDate,
    additionalFeatures,
    fetchCurrentWeather,
    fetchHistoricalWeather,
    clearData,
  } = useWeather();

  const [currentLocation, setCurrentLocation] = useState('');

  // Handle search
  const handleSearch = async (locationQuery) => {
    try {
      setCurrentLocation(locationQuery);
      await fetchCurrentWeather(locationQuery);
    } catch (err) {
      // Error is handled by the hook
      console.error('Search error:', err);
    }
  };

  // Handle historical weather fetch
  const handleFetchHistorical = async (date) => {
    if (!currentLocation) {
      alert('Please search for a location first');
      return;
    }
    try {
      await fetchHistoricalWeather(currentLocation, date);
    } catch (err) {
      console.error('Historical fetch error:', err);
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1 className="app-title">Weather Application</h1>
        <p className="app-subtitle">Get current, historical weather data and generate reports</p>
      </header>

      <div className="dashboard-content">
        {/* Search Section */}
        <section className="dashboard-section">
          <SearchBar onSearch={handleSearch} loading={loading} />
        </section>

        {/* Error Display */}
        {error && (
          <section className="dashboard-section">
            <div className="error-container">
              <p className="error-text">⚠️ {error}</p>
            </div>
          </section>
        )}

        {/* Loading Indicator */}
        {loading && (
          <section className="dashboard-section">
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Loading weather data...</p>
            </div>
          </section>
        )}

        {/* Current Weather Section */}
        {currentWeather && !loading && (
          <section className="dashboard-section">
            <WeatherCard weather={currentWeather} location={location} />
          </section>
        )}

        {/* Additional Features Section */}
        {additionalFeatures && !loading && (
          <section className="dashboard-section">
            <div className="additional-features">
              <h2 className="section-title">Additional Features</h2>
              {additionalFeatures.astronomy && (
                <div className="astronomy-section">
                  <h3>Astronomy</h3>
                  <div className="astronomy-details">
                    {additionalFeatures.astronomy.sunrise && (
                      <p><strong>Sunrise:</strong> {additionalFeatures.astronomy.sunrise}</p>
                    )}
                    {additionalFeatures.astronomy.sunset && (
                      <p><strong>Sunset:</strong> {additionalFeatures.astronomy.sunset}</p>
                    )}
                    {additionalFeatures.astronomy.moonrise && (
                      <p><strong>Moonrise:</strong> {additionalFeatures.astronomy.moonrise}</p>
                    )}
                    {additionalFeatures.astronomy.moonset && (
                      <p><strong>Moonset:</strong> {additionalFeatures.astronomy.moonset}</p>
                    )}
                  </div>
                </div>
              )}
              {additionalFeatures.airQuality && (
                <div className="air-quality-section">
                  <h3>Air Quality</h3>
                  <div className="air-quality-details">
                    {Object.entries(additionalFeatures.airQuality).map(([key, value]) => (
                      <p key={key}>
                        <strong>{key.replace(/_/g, ' ').toUpperCase()}:</strong> {value}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Historical Weather Section */}
        {currentWeather && !loading && (
          <section className="dashboard-section">
            <HistoricalWeather
              onFetchHistorical={handleFetchHistorical}
              historicalWeather={historicalWeather}
              location={location}
              loading={loading}
            />
          </section>
        )}

        {/* Report Section */}
        {currentWeather && !loading && (
          <section className="dashboard-section">
            <ReportView
              location={location}
              currentWeather={currentWeather}
              historicalWeather={historicalWeather}
              historicalDate={historicalDate}
              additionalFeatures={additionalFeatures}
            />
          </section>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
