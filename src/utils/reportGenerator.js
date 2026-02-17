import jsPDF from 'jspdf';

/**
 * Weather Report Generator Utility
 * Generates structured weather reports in multiple formats
 */

/**
 * Generate formatted JSON report
 * @param {Object} data - Weather data object
 * @returns {Object} Formatted report object
 */
export const generateJSONReport = (data) => {
  const {
    location,
    currentWeather,
    historicalWeather,
    historicalDate,
    additionalFeatures,
  } = data;

  const report = {
    reportType: 'Weather Report',
    generatedAt: new Date().toISOString(),
    location: {
      name: location?.name || 'N/A',
      country: location?.country || 'N/A',
      region: location?.region || 'N/A',
      lat: location?.lat || 'N/A',
      lon: location?.lon || 'N/A',
      timezone: location?.timezone_id || 'N/A',
    },
    currentWeather: currentWeather
      ? {
          date: currentWeather.observation_time || 'N/A',
          temperature: `${currentWeather.temperature}°C`,
          feelsLike: `${currentWeather.feelslike}°C`,
          humidity: `${currentWeather.humidity}%`,
          windSpeed: `${currentWeather.wind_speed} km/h`,
          windDirection: currentWeather.wind_dir || 'N/A',
          pressure: `${currentWeather.pressure} mb`,
          uvIndex: currentWeather.uv_index || 'N/A',
          visibility: `${currentWeather.visibility} km`,
          description: currentWeather.weather_descriptions?.[0] || 'N/A',
          weatherCode: currentWeather.weather_code || 'N/A',
        }
      : null,
    historicalWeather: historicalWeather && historicalDate
      ? {
          date: historicalDate,
          temperature: `${historicalWeather.temperature}°C`,
          feelsLike: `${historicalWeather.feelslike}°C`,
          humidity: `${historicalWeather.humidity}%`,
          windSpeed: `${historicalWeather.wind_speed} km/h`,
          windDirection: historicalWeather.wind_dir || 'N/A',
          pressure: `${historicalWeather.pressure} mb`,
          description: historicalWeather.weather_descriptions?.[0] || 'N/A',
        }
      : null,
    comparison: currentWeather && historicalWeather
      ? {
          temperatureDiff: `${(currentWeather.temperature - historicalWeather.temperature).toFixed(1)}°C`,
          humidityDiff: `${(currentWeather.humidity - historicalWeather.humidity).toFixed(1)}%`,
          pressureDiff: `${(currentWeather.pressure - historicalWeather.pressure).toFixed(1)} mb`,
        }
      : null,
    additionalFeatures: additionalFeatures
      ? {
          astronomy: additionalFeatures.astronomy || null,
          airQuality: additionalFeatures.air_quality || null,
        }
      : null,
    summary: generateSummary(data),
    insights: generateInsights(data),
  };

  return report;
};

/**
 * Generate formatted text report
 * @param {Object} data - Weather data object
 * @returns {string} Formatted report string
 */
export const generateTextReport = (data) => {
  const report = generateJSONReport(data);
  let text = '';

  text += '='.repeat(60) + '\n';
  text += '           WEATHER REPORT\n';
  text += '='.repeat(60) + '\n\n';

  text += `Generated At: ${new Date(report.generatedAt).toLocaleString()}\n\n`;

  text += 'LOCATION:\n';
  text += `  Name: ${report.location.name}\n`;
  text += `  Country: ${report.location.country}\n`;
  text += `  Region: ${report.location.region}\n`;
  text += `  Coordinates: ${report.location.lat}, ${report.location.lon}\n`;
  text += `  Timezone: ${report.location.timezone}\n\n`;

  if (report.currentWeather) {
    text += 'CURRENT WEATHER:\n';
    text += `  Date: ${report.currentWeather.date}\n`;
    text += `  Temperature: ${report.currentWeather.temperature}\n`;
    text += `  Feels Like: ${report.currentWeather.feelsLike}\n`;
    text += `  Humidity: ${report.currentWeather.humidity}\n`;
    text += `  Wind Speed: ${report.currentWeather.windSpeed}\n`;
    text += `  Wind Direction: ${report.currentWeather.windDirection}\n`;
    text += `  Pressure: ${report.currentWeather.pressure}\n`;
    text += `  UV Index: ${report.currentWeather.uvIndex}\n`;
    text += `  Visibility: ${report.currentWeather.visibility}\n`;
    text += `  Description: ${report.currentWeather.description}\n\n`;
  }

  if (report.historicalWeather) {
    text += 'HISTORICAL WEATHER:\n';
    text += `  Date: ${report.historicalWeather.date}\n`;
    text += `  Temperature: ${report.historicalWeather.temperature}\n`;
    text += `  Feels Like: ${report.historicalWeather.feelsLike}\n`;
    text += `  Humidity: ${report.historicalWeather.humidity}\n`;
    text += `  Wind Speed: ${report.historicalWeather.windSpeed}\n`;
    text += `  Wind Direction: ${report.historicalWeather.windDirection}\n`;
    text += `  Pressure: ${report.historicalWeather.pressure}\n`;
    text += `  Description: ${report.historicalWeather.description}\n\n`;
  }

  if (report.comparison) {
    text += 'COMPARISON (Current vs Historical):\n';
    text += `  Temperature Difference: ${report.comparison.temperatureDiff}\n`;
    text += `  Humidity Difference: ${report.comparison.humidityDiff}\n`;
    text += `  Pressure Difference: ${report.comparison.pressureDiff}\n\n`;
  }

  if (report.additionalFeatures) {
    if (report.additionalFeatures.astronomy) {
      text += 'ASTRONOMY:\n';
      text += `  Sunrise: ${report.additionalFeatures.astronomy.sunrise}\n`;
      text += `  Sunset: ${report.additionalFeatures.astronomy.sunset}\n`;
      text += `  Moonrise: ${report.additionalFeatures.astronomy.moonrise}\n`;
      text += `  Moonset: ${report.additionalFeatures.astronomy.moonset}\n\n`;
    }
  }

  text += 'SUMMARY:\n';
  text += `  ${report.summary}\n\n`;

  if (report.insights) {
    text += 'ADDITIONAL INSIGHTS:\n';
    report.insights.forEach((insight, index) => {
      text += `  ${index + 1}. ${insight}\n`;
    });
  }

  text += '\n' + '='.repeat(60) + '\n';

  return text;
};

/**
 * Generate summary text
 * @param {Object} data - Weather data object
 * @returns {string} Summary text
 */
const generateSummary = (data) => {
  const { currentWeather, historicalWeather } = data;

  if (!currentWeather) {
    return 'No current weather data available.';
  }

  let summary = `Current conditions in ${data.location?.name || 'the location'}: `;
  summary += `${currentWeather.weather_descriptions?.[0] || 'N/A'} `;
  summary += `with a temperature of ${currentWeather.temperature}°C. `;

  if (historicalWeather) {
    const tempDiff = currentWeather.temperature - historicalWeather.temperature;
    summary += `Compared to historical data, the temperature is `;
    summary += `${tempDiff > 0 ? 'higher' : 'lower'} by ${Math.abs(tempDiff).toFixed(1)}°C.`;
  }

  return summary;
};

/**
 * Generate insights array
 * @param {Object} data - Weather data object
 * @returns {Array<string>} Array of insight strings
 */
const generateInsights = (data) => {
  const insights = [];
  const { currentWeather, historicalWeather } = data;

  if (!currentWeather) {
    return insights;
  }

  // Temperature insights
  if (currentWeather.temperature > 30) {
    insights.push('High temperature detected. Stay hydrated and avoid prolonged sun exposure.');
  } else if (currentWeather.temperature < 10) {
    insights.push('Low temperature detected. Dress warmly and be cautious of cold conditions.');
  }

  // Humidity insights
  if (currentWeather.humidity > 70) {
    insights.push('High humidity levels may make it feel warmer than the actual temperature.');
  } else if (currentWeather.humidity < 30) {
    insights.push('Low humidity levels detected. Consider using moisturizer and staying hydrated.');
  }

  // Wind insights
  if (currentWeather.wind_speed > 20) {
    insights.push('Strong winds detected. Be cautious when outdoors.');
  }

  // UV Index insights
  if (currentWeather.uv_index >= 6) {
    insights.push('High UV index. Use sun protection and limit sun exposure.');
  }

  // Comparison insights
  if (historicalWeather) {
    const tempDiff = currentWeather.temperature - historicalWeather.temperature;
    if (Math.abs(tempDiff) > 5) {
      insights.push(
        `Significant temperature change from historical data (${tempDiff > 0 ? '+' : ''}${tempDiff.toFixed(1)}°C).`
      );
    }
  }

  return insights;
};

/**
 * Generate and download PDF report
 * @param {Object} data - Weather data object
 */
export const generatePDFReport = (data) => {
  const report = generateJSONReport(data);
  const doc = new jsPDF();

  let yPos = 20;
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const maxWidth = pageWidth - 2 * margin;

  // Title
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('WEATHER REPORT', pageWidth / 2, yPos, { align: 'center' });
  yPos += 10;

  // Generated date
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(
    `Generated: ${new Date(report.generatedAt).toLocaleString()}`,
    pageWidth / 2,
    yPos,
    { align: 'center' }
  );
  yPos += 15;

  // Location
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('LOCATION', margin, yPos);
  yPos += 7;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Name: ${report.location.name}`, margin, yPos);
  yPos += 6;
  doc.text(`Country: ${report.location.country}`, margin, yPos);
  yPos += 6;
  doc.text(`Region: ${report.location.region}`, margin, yPos);
  yPos += 6;
  doc.text(`Coordinates: ${report.location.lat}, ${report.location.lon}`, margin, yPos);
  yPos += 10;

  // Check if we need a new page
  if (yPos > 250) {
    doc.addPage();
    yPos = 20;
  }

  // Current Weather
  if (report.currentWeather) {
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('CURRENT WEATHER', margin, yPos);
    yPos += 7;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    const currentLines = [
      `Temperature: ${report.currentWeather.temperature}`,
      `Feels Like: ${report.currentWeather.feelsLike}`,
      `Humidity: ${report.currentWeather.humidity}`,
      `Wind Speed: ${report.currentWeather.windSpeed}`,
      `Wind Direction: ${report.currentWeather.windDirection}`,
      `Pressure: ${report.currentWeather.pressure}`,
      `UV Index: ${report.currentWeather.uvIndex}`,
      `Description: ${report.currentWeather.description}`,
    ];
    currentLines.forEach((line) => {
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      doc.text(line, margin, yPos);
      yPos += 6;
    });
    yPos += 5;
  }

  // Historical Weather
  if (report.historicalWeather) {
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('HISTORICAL WEATHER', margin, yPos);
    yPos += 7;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    const historicalLines = [
      `Date: ${report.historicalWeather.date}`,
      `Temperature: ${report.historicalWeather.temperature}`,
      `Feels Like: ${report.historicalWeather.feelsLike}`,
      `Humidity: ${report.historicalWeather.humidity}`,
      `Wind Speed: ${report.historicalWeather.windSpeed}`,
      `Pressure: ${report.historicalWeather.pressure}`,
    ];
    historicalLines.forEach((line) => {
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      doc.text(line, margin, yPos);
      yPos += 6;
    });
    yPos += 5;
  }

  // Comparison
  if (report.comparison) {
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('COMPARISON', margin, yPos);
    yPos += 7;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`Temperature Difference: ${report.comparison.temperatureDiff}`, margin, yPos);
    yPos += 6;
    doc.text(`Humidity Difference: ${report.comparison.humidityDiff}`, margin, yPos);
    yPos += 6;
    doc.text(`Pressure Difference: ${report.comparison.pressureDiff}`, margin, yPos);
    yPos += 10;
  }

  // Summary
  if (yPos > 250) {
    doc.addPage();
    yPos = 20;
  }
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('SUMMARY', margin, yPos);
  yPos += 7;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  const summaryLines = doc.splitTextToSize(report.summary, maxWidth);
  summaryLines.forEach((line) => {
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }
    doc.text(line, margin, yPos);
    yPos += 6;
  });

  // Insights
  if (report.insights && report.insights.length > 0) {
    yPos += 5;
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('ADDITIONAL INSIGHTS', margin, yPos);
    yPos += 7;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    report.insights.forEach((insight) => {
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      const insightLines = doc.splitTextToSize(`• ${insight}`, maxWidth);
      insightLines.forEach((line) => {
        if (yPos > 250) {
          doc.addPage();
          yPos = 20;
        }
        doc.text(line, margin, yPos);
        yPos += 6;
      });
    });
  }

  // Save PDF
  const fileName = `weather-report-${report.location.name}-${new Date().toISOString().split('T')[0]}.pdf`;
  doc.save(fileName);
};

/**
 * Copy report to clipboard
 * @param {Object} data - Weather data object
 */
export const copyReportToClipboard = async (data) => {
  const textReport = generateTextReport(data);
  try {
    await navigator.clipboard.writeText(textReport);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
};
