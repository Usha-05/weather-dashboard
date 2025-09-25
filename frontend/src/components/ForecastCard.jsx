
import React from 'react';

export default function ForecastCard({ data = [], units }) {
  const tempUnit = units === 'metric' ? '°C' : '°F';
  return (
    <div className="forecast">
      <h3>5-Day Forecast</h3>
      <div className="forecast-grid">
        {data.map(item=>(
          <div className="forecast-item" key={item.date}>
            <div>{new Date(item.date).toLocaleDateString()}</div>
            <div>{Math.round(item.temp_max)}{tempUnit} / {Math.round(item.temp_min)}{tempUnit}</div>
            <div>{item.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
