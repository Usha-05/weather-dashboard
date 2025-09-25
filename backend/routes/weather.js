
const express = require('express');
const axios = require('axios');
const router = express.Router();
const key = process.env.OPENWEATHERMAP_KEY;
if (!key) throw new Error('OPENWEATHERMAP_KEY not set in .env');

router.get('/current', async (req, res) => {
  try {
    const { q, lat, lon, units = 'metric' } = req.query;
    let url;
    if (q) {
      url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&units=${units}&appid=${key}`;
    } else if (lat && lon) {
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${key}`;
    } else {
      return res.status(400).json({ message: 'Provide q or lat & lon' });
    }
    const resp = await axios.get(url);
    res.json(resp.data);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ message: err.response?.data || err.message });
  }
});

router.get('/forecast', async (req, res) => {
  try {
    const { q, lat, lon, units = 'metric' } = req.query;
    let url;
    if (q) {
      url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(q)}&units=${units}&appid=${key}`;
    } else if (lat && lon) {
      url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${key}`;
    } else {
      return res.status(400).json({ message: 'Provide q or lat & lon' });
    }
    const resp = await axios.get(url);
    const list = resp.data.list;
    const days = {};
    list.forEach(item => {
      const date = item.dt_txt.split(' ')[0];
      if (!days[date]) days[date] = [];
      days[date].push(item);
    });
    const daily = Object.keys(days).slice(0, 5).map(date => {
      const items = days[date];
      const temps = items.map(i => i.main.temp);
      const descriptions = items.map(i => i.weather[0].description);
      return {
        date,
        temp_min: Math.min(...temps),
        temp_max: Math.max(...temps),
        description: descriptions[0]
      };
    });
    res.json({ city: resp.data.city, daily, raw: resp.data });
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ message: err.response?.data || err.message });
  }
});

module.exports = router;
