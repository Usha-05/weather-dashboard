
import axios from 'axios';

const API_ROOT = process.env.REACT_APP_API_ROOT || 'http://localhost:5000/api';

export const fetchCurrentByCity = (city, units='metric') =>
  axios.get(`${API_ROOT}/weather/current`, { params: { q: city, units } }).then(r=>r.data);

export const fetchCurrentByCoords = (lat, lon, units='metric') =>
  axios.get(`${API_ROOT}/weather/current`, { params: { lat, lon, units } }).then(r=>r.data);

export const fetchForecast = (params) =>
  axios.get(`${API_ROOT}/weather/forecast`, { params }).then(r=>r.data);
