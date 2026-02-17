import '../styles/components/WeatherCard.css';

/**
 * WeatherCard Component
 * Displays current weather information in a clean card layout
 */
const WeatherCard = ({ weather, location, title = 'Current Weather' }) => {
  if (!weather) {
    return null;
  }

  const getWindDirection = (degrees) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return directions[Math.round(degrees / 22.5) % 16];
  };

  return (
    <div className="weather-card">
      <h2 className="weather-card-title">{title}</h2>
      {location && (
        <div className="weather-location">
          <span className="location-name">{location.name}</span>
          {location.region && <span className="location-region">, {location.region}</span>}
          {location.country && <span className="location-country">, {location.country}</span>}
        </div>
      )}
      
      <div className="weather-main">
        <div className="weather-temp-section">
          <div className="temperature">
            {weather.temperature}°C
          </div>
          <div className="feels-like">
            Feels like {weather.feelslike}°C
          </div>
          <div className="weather-description">
            {weather.weather_descriptions?.[0] || 'N/A'}
          </div>
        </div>
        {weather.weather_icons && weather.weather_icons[0] && (
          <div className="weather-icon">
            <img
              src={weather.weather_icons[0]}
              alt={weather.weather_descriptions?.[0] || 'Weather icon'}
            />
          </div>
        )}
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Humidity:</span>
          <span className="detail-value">{weather.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind Speed:</span>
          <span className="detail-value">{weather.wind_speed} km/h</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind Direction:</span>
          <span className="detail-value">
            {weather.wind_dir ? `${weather.wind_dir} (${getWindDirection(weather.wind_degree || 0)})` : 'N/A'}
          </span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Pressure:</span>
          <span className="detail-value">{weather.pressure} mb</span>
        </div>
        {weather.uv_index !== undefined && (
          <div className="detail-item">
            <span className="detail-label">UV Index:</span>
            <span className="detail-value">{weather.uv_index}</span>
          </div>
        )}
        {weather.visibility !== undefined && (
          <div className="detail-item">
            <span className="detail-label">Visibility:</span>
            <span className="detail-value">{weather.visibility} km</span>
          </div>
        )}
        {weather.observation_time && (
          <div className="detail-item">
            <span className="detail-label">Observation Time:</span>
            <span className="detail-value">{weather.observation_time}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherCard;
