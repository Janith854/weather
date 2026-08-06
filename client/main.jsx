import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import { FavoritesProvider } from './context/FavoritesContext.jsx';
import { WeatherProvider } from './context/WeatherContext.jsx';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <WeatherProvider>
          <ToastProvider>
            <FavoritesProvider>
              <App />
            </FavoritesProvider>
          </ToastProvider>
        </WeatherProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
