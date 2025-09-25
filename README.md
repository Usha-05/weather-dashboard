
# Weather Dashboard (MERN Stack)

## Features
- Search weather by city (current + 5-day forecast)
- Show weather of current location (Geolocation API)
- Toggle Celsius/Fahrenheit
- Save favorite cities (localStorage; optional MongoDB backend)
- Clean React UI

## Run locally
1. Clone repo and install backend:
```bash
cd backend
npm install
cp .env.example .env # set your OPENWEATHERMAP_KEY
npm run dev
```

2. Install frontend:
```bash
cd ../frontend
npm install
npm start
```

Frontend: http://localhost:3000  
Backend: http://localhost:5000/api

## Deployment
- Backend: Render / Railway
- Frontend: Vercel / Netlify (set REACT_APP_API_ROOT to backend URL)

---
Built as part of MERN Internship Task 10.
