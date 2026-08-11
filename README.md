# WeatherSphere - devops 
## CI/CD test 01

WeatherSphere is a production-ready MERN stack weather dashboard. Search any city worldwide, view current conditions, hourly trends, and a 5-day forecast powered by the OpenWeatherMap API. Save favorite cities and browse recent searches stored in MongoDB Atlas.

## Features

- Current weather: temperature, feels like, humidity, pressure, wind, visibility, clouds, coordinates, timezone, sunrise/sunset
- 5-day forecast and hourly forecast cards
- Favorite cities (add/remove) persisted in MongoDB
- Recent searches (last 10) persisted in MongoDB
- Dark mode with glassmorphism UI
- Responsive layout for mobile and desktop
- Loading spinner, skeleton loaders, toast notifications
- 404 page and offline detection

## Technology Stack

**Frontend:** React 19, Vite, React Router DOM, Axios, Tailwind CSS, React Icons, Context API

**Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose, Axios, dotenv, cors, helmet, morgan, compression, express-validator

**API:** OpenWeatherMap

## Folder Structure

```text
weather/
  package.json                 # npm workspaces root
  .env.example
  README.md
  postman/
    WeatherSphere.postman_collection.json
  server/
    config/
    controllers/
    middleware/
    models/
    routes/
    services/
    utils/
    validators/
    app.js
    index.js
  client/
    assets/
    components/
    context/
    hooks/
    layouts/
    pages/
    services/
    styles/
    App.jsx
    main.jsx
```

## Installation Guide

1. Clone the repository and open the project folder.
2. Install dependencies from the root (installs server + client workspaces):

```bash
npm install
```

3. Create environment files:

```bash
copy server\.env.example server\.env
copy client\.env.example client\.env
```

4. Fill in `server/.env` with your MongoDB URI and OpenWeatherMap API key.

## Environment Variables

### Server (`server/.env`)

| Variable | Description |
|----------|-------------|
| `PORT` | API port (default `5000`) |
| `MONGO_URI` | MongoDB Atlas connection string (include database name, e.g. `/weathersphere`) |
| `OPENWEATHER_API_KEY` | API key from [OpenWeatherMap](https://openweathermap.org/api) |
| `CLIENT_URL` | Frontend origin for CORS (default `http://localhost:5173`) |

Example (replace credentials):

```env
PORT=5000
MONGO_URI=mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/weathersphere?retryWrites=true&w=majority&appName=Cluster0
OPENWEATHER_API_KEY=your_key_here
CLIENT_URL=http://localhost:5173
```

### Client (`client/.env`)

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | API base path (default `/api` via Vite proxy) |

## API Setup (OpenWeatherMap)

1. Create a free account at [openweathermap.org](https://openweathermap.org).
2. Generate an API key under your account dashboard.
3. Add the key to `OPENWEATHER_API_KEY` in `server/.env`.
4. New keys can take a few minutes to activate.

## MongoDB Setup

1. Create a cluster in [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow your IP (or `0.0.0.0/0` for development).
3. Copy the connection string and set `MONGO_URI` in `server/.env`.
4. Append a database name before the query string, for example: `...mongodb.net/weathersphere?retryWrites=true...`

Collections used:

- `favorites`
- `recentSearches`

## Run Backend

```bash
cd server
npm install
npm run dev
```

Server runs at `http://localhost:5000` (health: `GET /api/health`).

## Run Frontend

```bash
cd client
npm install
npm run dev
```

App runs at `http://localhost:5173`.

## Run Both (from root)

```bash
npm install
npm run dev
```

## Available Scripts

| Location | Script | Description |
|----------|--------|-------------|
| Root | `npm run dev` | Start server and client concurrently |
| Root | `npm run build` | Build client for production |
| Server | `npm run dev` | Start API with file watch |
| Server | `npm start` | Start API (production) |
| Client | `npm run dev` | Vite dev server |
| Client | `npm run build` | Production build |
| Client | `npm run preview` | Preview production build |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/weather/:city` | Current weather |
| GET | `/api/forecast/:city` | 5-day + hourly forecast |
| GET | `/api/favorites` | List favorites |
| POST | `/api/favorites` | Add favorite |
| DELETE | `/api/favorites/:id` | Remove favorite |
| GET | `/api/recent` | List recent searches |
| POST | `/api/recent` | Save recent search |

Import `postman/WeatherSphere.postman_collection.json` into Postman to test all routes.

## Troubleshooting

- **City not found:** Check spelling; OpenWeatherMap returns 404 for unknown cities.
- **401 from weather API:** Invalid or inactive `OPENWEATHER_API_KEY`; wait a few minutes after creating a new key.
- **MongoDB connection failed:** Verify `MONGO_URI`, IP whitelist, username/password, and database name in the URI.
- **CORS errors:** Ensure `CLIENT_URL` matches the Vite dev URL (`http://localhost:5173`).
- **Frontend cannot reach API:** Use Vite proxy (`/api`) or set `VITE_API_URL` to full backend URL.

## Future Improvements

- User authentication and per-user favorites
- Geolocation-based default city
- Weather maps and alerts
- Unit toggle (°C / °F)
- Redis caching for API responses
- Docker Compose for one-command deployment

## License

MIT — see [LICENSE](LICENSE).
