import { useState } from 'react';
import {
  generateJSONReport,
  generateTextReport,
  generatePDFReport,
  copyReportToClipboard,
} from '../utils/reportGenerator';
import '../styles/components/ReportView.css';

/**
 * ReportView Component
 * Displays and allows export of weather reports
 */
const ReportView = ({
  location,
  currentWeather,
  historicalWeather,
  historicalDate,
  additionalFeatures,
}) => {
  const [reportGenerated, setReportGenerated] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const reportData = {
    location,
    currentWeather,
    historicalWeather,
    historicalDate,
    additionalFeatures,
  };

  const handleGenerateReport = () => {
    if (!currentWeather) {
      alert('Please fetch current weather data first');
      return;
    }
    setReportGenerated(true);
  };

  const handleDownloadPDF = () => {
    try {
      generatePDFReport(reportData);
    } catch (error) {
      console.error('Failed to generate PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  const handleCopyToClipboard = async () => {
    const success = await copyReportToClipboard(reportData);
    if (success) {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 3000);
    } else {
      alert('Failed to copy to clipboard. Please try again.');
    }
  };

  const handleViewReport = () => {
    const textReport = generateTextReport(reportData);
    const newWindow = window.open();
    newWindow.document.write(`<pre>${textReport}</pre>`);
    newWindow.document.close();
  };

  if (!currentWeather) {
    return (
      <div className="report-view-container">
        <h2 className="section-title">Weather Report</h2>
        <p className="no-data-message">
          Fetch current weather data to generate a report.
        </p>
      </div>
    );
  }

  const report = generateJSONReport(reportData);

  return (
    <div className="report-view-container">
      <h2 className="section-title">Weather Report</h2>

      {!reportGenerated ? (
        <div className="report-actions">
          <button onClick={handleGenerateReport} className="generate-button">
            Generate Report
          </button>
        </div>
      ) : (
        <>
          <div className="report-actions">
            <button onClick={handleViewReport} className="action-button">
              View Report
            </button>
            <button onClick={handleDownloadPDF} className="action-button">
              Download PDF
            </button>
            <button
              onClick={handleCopyToClipboard}
              className={`action-button ${copySuccess ? 'success' : ''}`}
            >
              {copySuccess ? '✓ Copied!' : 'Copy to Clipboard'}
            </button>
          </div>

          <div className="report-content">
            <div className="report-section">
              <h3>Location</h3>
              <p>
                <strong>Name:</strong> {report.location.name}
              </p>
              <p>
                <strong>Country:</strong> {report.location.country}
              </p>
              <p>
                <strong>Region:</strong> {report.location.region}
              </p>
              <p>
                <strong>Coordinates:</strong> {report.location.lat}, {report.location.lon}
              </p>
            </div>

            {report.currentWeather && (
              <div className="report-section">
                <h3>Current Weather</h3>
                <p>
                  <strong>Date:</strong> {report.currentWeather.date}
                </p>
                <p>
                  <strong>Temperature:</strong> {report.currentWeather.temperature}
                </p>
                <p>
                  <strong>Feels Like:</strong> {report.currentWeather.feelsLike}
                </p>
                <p>
                  <strong>Humidity:</strong> {report.currentWeather.humidity}
                </p>
                <p>
                  <strong>Wind:</strong> {report.currentWeather.windSpeed} ({report.currentWeather.windDirection})
                </p>
                <p>
                  <strong>Pressure:</strong> {report.currentWeather.pressure}
                </p>
                <p>
                  <strong>Description:</strong> {report.currentWeather.description}
                </p>
              </div>
            )}

            {report.historicalWeather && (
              <div className="report-section">
                <h3>Historical Weather</h3>
                <p>
                  <strong>Date:</strong> {report.historicalWeather.date}
                </p>
                <p>
                  <strong>Temperature:</strong> {report.historicalWeather.temperature}
                </p>
                <p>
                  <strong>Humidity:</strong> {report.historicalWeather.humidity}
                </p>
                <p>
                  <strong>Wind:</strong> {report.historicalWeather.windSpeed}
                </p>
              </div>
            )}

            {report.comparison && (
              <div className="report-section">
                <h3>Comparison (Current vs Historical)</h3>
                <p>
                  <strong>Temperature Difference:</strong> {report.comparison.temperatureDiff}
                </p>
                <p>
                  <strong>Humidity Difference:</strong> {report.comparison.humidityDiff}
                </p>
                <p>
                  <strong>Pressure Difference:</strong> {report.comparison.pressureDiff}
                </p>
              </div>
            )}

            <div className="report-section">
              <h3>Summary</h3>
              <p>{report.summary}</p>
            </div>

            {report.insights && report.insights.length > 0 && (
              <div className="report-section">
                <h3>Additional Insights</h3>
                <ul>
                  {report.insights.map((insight, index) => (
                    <li key={index}>{insight}</li>
                  ))}
                </ul>
              </div>
            )}

            {report.additionalFeatures?.astronomy && (
              <div className="report-section">
                <h3>Astronomy</h3>
                <p>
                  <strong>Sunrise:</strong> {report.additionalFeatures.astronomy.sunrise}
                </p>
                <p>
                  <strong>Sunset:</strong> {report.additionalFeatures.astronomy.sunset}
                </p>
                {report.additionalFeatures.astronomy.moonrise && (
                  <p>
                    <strong>Moonrise:</strong> {report.additionalFeatures.astronomy.moonrise}
                  </p>
                )}
                {report.additionalFeatures.astronomy.moonset && (
                  <p>
                    <strong>Moonset:</strong> {report.additionalFeatures.astronomy.moonset}
                  </p>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ReportView;
