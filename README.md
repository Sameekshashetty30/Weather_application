# Weather Application

A production-ready React application that integrates with the Weatherstack API to fetch and display current weather, historical weather data, and generate comprehensive weather reports.

## Features

✅ **Location Search** - Search by city name or city,country format  
✅ **Current Weather** - Display comprehensive current weather information  
✅ **Historical Weather** - Fetch and compare historical weather data  
✅ **Additional Features** - Access astronomy data, air quality, and more  
✅ **Weather Reports** - Generate, view, download (PDF), and copy weather reports  
✅ **Responsive Design** - Works seamlessly on desktop and mobile devices  
✅ **Error Handling** - Graceful error handling with user-friendly messages  
✅ **Loading States** - Visual feedback during API calls  

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client for API requests
- **jsPDF** - PDF generation for reports
- **Weatherstack API** - Weather data provider

## Project Structure

```
weather-app/
├── public/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx          # Location search component
│   │   ├── WeatherCard.jsx        # Current weather display
│   │   ├── HistoricalWeather.jsx  # Historical weather component
│   │   └── ReportView.jsx         # Report generation and export
│   ├── services/
│   │   └── weatherService.js      # API integration layer
│   ├── utils/
│   │   └── reportGenerator.js     # Report generation utilities
│   ├── hooks/
│   │   └── useWeather.js          # Custom hook for weather data
│   ├── pages/
│   │   └── Dashboard.jsx         # Main dashboard page
│   ├── styles/
│   │   ├── App.css
│   │   ├── pages/
│   │   │   └── Dashboard.css
│   │   └── components/
│   │       ├── SearchBar.css
│   │       ├── WeatherCard.css
│   │       ├── HistoricalWeather.css
│   │       └── ReportView.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example                   # Environment variables template
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Weatherstack API key ([Get one here](https://weatherstack.com/))

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd weather
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Weatherstack API key:
   ```
   VITE_WEATHERSTACK_API_KEY=your_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## Usage

### Searching for Weather

1. Enter a city name (e.g., "London") or city,country format (e.g., "London,UK")
2. Click "Search" or press Enter
3. Current weather information will be displayed

### Historical Weather

1. After searching for a location, select a date from the date picker
2. Click "Fetch Historical Data"
3. Historical weather will be displayed alongside current weather

### Generating Reports

1. After fetching current weather, click "Generate Report"
2. View the report in the formatted layout
3. Use the action buttons to:
   - **View Report** - Open report in a new window
   - **Download PDF** - Download report as PDF file
   - **Copy to Clipboard** - Copy report text to clipboard

## API Endpoints Used

The application uses the following Weatherstack API endpoints:

- `/current` - Current weather data
- `/historical` - Historical weather data
- `/forecast` - Forecast data (if available in your plan)

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_WEATHERSTACK_API_KEY` | Your Weatherstack API access key | Yes |

## Building for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## Deployment

### Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variable `VITE_WEATHERSTACK_API_KEY`
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import project in Netlify
3. Add environment variable `VITE_WEATHERSTACK_API_KEY`
4. Deploy

**Note:** Make sure `.env` is in `.gitignore` (already included) and never commit your API key.

## Features Breakdown

### Current Weather Display

- Temperature and feels-like temperature
- Humidity percentage
- Wind speed and direction
- Atmospheric pressure
- UV index
- Visibility
- Weather description and icon

### Historical Weather

- Compare current weather with historical data
- View temperature differences
- Analyze weather trends

### Report Generation

Reports include:
- Location details
- Current weather metrics
- Historical weather (if fetched)
- Comparison analysis
- Summary and insights
- Additional features (astronomy, air quality)

## Error Handling

The application handles various error scenarios:
- Invalid location
- API key issues
- Network errors
- API rate limits
- Invalid date formats

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues related to:
- **Weatherstack API**: Check [Weatherstack Documentation](https://weatherstack.com/documentation)
- **Application Issues**: Open an issue in the repository

## Notes

- The Weatherstack API has different plan tiers with varying features
- Historical data availability depends on your API plan
- Some features (like forecast) may require premium plans
- API rate limits apply based on your subscription

---

Built with ❤️ using React and Weatherstack API
