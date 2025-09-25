
import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastCard from './components/ForecastCard';
import Favorites from './components/Favorites';
import { fetchCurrentByCity, fetchCurrentByCoords, fetchForecast } from './services/api';

export default function App() {
  const [units, setUnits] = useState(() => localStorage.getItem('units') || 'metric');
  const [query, setQuery] = useState('');
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(()=> {
    localStorage.setItem('units', units);
  }, [units]);

  const handleSearch = async (city) => {
    setError(null);
    setLoading(true);
    try {
      const cur = await fetchCurrentByCity(city, units);
      setCurrent(cur);
      const fc = await fetchForecast({ q: city, units });
      setForecast(fc);
      setQuery('');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally { setLoading(false); }
  };

  const handleUseLocation = () => {
    setError(null);
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const { latitude: lat, longitude: lon } = pos.coords;
        const cur = await fetchCurrentByCoords(lat, lon, units);
        setCurrent(cur);
        const fc = await fetchForecast({ lat, lon, units });
        setForecast(fc);
      } catch (err) {
        setError(err.message);
      } finally { setLoading(false); }
    }, (err) => {
      setLoading(false);
      setError(err.message || 'Could not get location');
    });
  };

  return (
    <div className="app">
      <header>
        <h1>Weather Dashboard</h1>
        <div className="controls">
          <button onClick={()=>setUnits(u=>u==='metric'?'imperial':'metric')}>
            Toggle °{units==='metric'?'C':'F'}
          </button>
        </div>
      </header>

      <SearchBar
        value={query}
        onChange={setQuery}
        onSearch={()=>handleSearch(query)}
        onLocation={handleUseLocation}
      />

      <main>
        <div className="left">
          <Favorites onSelect={handleSearch} />
        </div>
        <div className="center">
          {loading && <p>Loading...</p>}
          {error && <p className="error">{error}</p>}
          {current && <WeatherCard data={current} units={units} />}
          {forecast && <ForecastCard data={forecast.daily} units={units} />}
        </div>
      </main>

      <footer>
        <small>Uses OpenWeatherMap • API key stored on backend</small>
      </footer>
    </div>
  );
}
