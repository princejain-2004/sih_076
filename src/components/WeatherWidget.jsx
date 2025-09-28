import React from 'react';
import { Cloud, Sun, CloudRain, Wind, Droplets } from 'lucide-react';

const WeatherWidget = () => {
  const weatherData = {
    temperature: 28,
    condition: 'cloudy',
    humidity: 75,
    windSpeed: 12,
    location: 'Kerala, India',
    forecast: [
      { day: 'Today', high: 32, low: 24, condition: 'Partly Cloudy' },
      { day: 'Tomorrow', high: 30, low: 22, condition: 'Light Rain' },
      { day: 'Day 3', high: 29, low: 21, condition: 'Cloudy' },
      { day: 'Day 4', high: 31, low: 23, condition: 'Sunny' },
    ]
  };

  const getWeatherIcon = (condition) => {
    switch (condition.toLowerCase()) {
      case 'sunny':
        return <Sun className="w-8 h-8 text-yellow-500" />;
      case 'cloudy':
      case 'partly cloudy':
        return <Cloud className="w-8 h-8 text-gray-500" />;
      case 'rainy':
      case 'light rain':
        return <CloudRain className="w-8 h-8 text-blue-500" />;
      default:
        return <Sun className="w-8 h-8 text-yellow-500" />;
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold">Weather</h3>
          <p className="text-blue-100 text-sm">{weatherData.location}</p>
        </div>
        {getWeatherIcon(weatherData.condition)}
      </div>

      <div className="flex items-center space-x-4 mb-6">
        <div className="text-3xl font-bold">{weatherData.temperature}°C</div>
        <div className="text-blue-100 capitalize">{weatherData.condition}</div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center space-x-2">
          <Droplets className="w-4 h-4 text-blue-200" />
          <span className="text-sm">Humidity: {weatherData.humidity}%</span>
        </div>
        <div className="flex items-center space-x-2">
          <Wind className="w-4 h-4 text-blue-200" />
          <span className="text-sm">Wind: {weatherData.windSpeed} km/h</span>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-blue-100">4-Day Forecast</h4>
        <div className="grid grid-cols-4 gap-2">
          {weatherData.forecast.map((day, index) => (
            <div key={index} className="text-center">
              <div className="text-xs text-blue-200 mb-1">{day.day}</div>
              <div className="flex justify-center mb-1">
                {getWeatherIcon(day.condition)}
              </div>
              <div className="text-xs">
                <div className="font-semibold">{day.high}°</div>
                <div className="text-blue-200">{day.low}°</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
