
import React from 'react';

export default function WeatherCard({ data, units }) {
  const tempUnit = units === 'metric' ? '°C' : '°F';
  const windUnit = units === 'metric' ? 'm/s' : 'mph';
  const weather = data.weather?.[0] || {};
  return (
    <div className="weather-card">
      <h2>{data.name}, {data.sys?.country}</h2>
      <p className="big">{Math.round(data.main.temp)}{tempUnit}</p>
      <p>{weather.main} — {weather.description}</p>
      <div className="meta">
        <div>Min: {Math.round(data.main.temp_min)}{tempUnit}</div>
        <div>Max: {Math.round(data.main.temp_max)}{tempUnit}</div>
        <div>Humidity: {data.main.humidity}%</div>
        <div>Wind: {data.wind?.speed} {windUnit}</div>
      </div>
    </div>
  );
}
