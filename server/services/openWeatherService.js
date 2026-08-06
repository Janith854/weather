import axios from 'axios';
import { env } from '../config/env.js';
import { AppError, weatherApiError } from '../utils/errorFactory.js';

const client = axios.create({
  baseURL: 'https://api.openweathermap.org',
  timeout: 15000,
});

const mapAxiosError = (error) => {
  if (error.response?.status === 404) {
    return new AppError('City not found', 404);
  }
  if (error.response?.status === 401) {
    return new AppError('Invalid OpenWeatherMap API key', 502);
  }
  if (error.code === 'ECONNABORTED' || error.code === 'ENOTFOUND') {
    return weatherApiError('Network error while contacting weather service');
  }
  return weatherApiError(error.response?.data?.message || 'Weather API request failed');
};

export const fetchCurrentWeather = async (city) => {
  try {
    const { data } = await client.get('/data/2.5/weather', {
      params: {
        q: city,
        appid: env.openWeatherApiKey,
        units: 'metric',
      },
    });
    return data;
  } catch (error) {
    throw mapAxiosError(error);
  }
};

export const fetchForecast = async (city) => {
  try {
    const { data } = await client.get('/data/2.5/forecast', {
      params: {
        q: city,
        appid: env.openWeatherApiKey,
        units: 'metric',
      },
    });
    return data;
  } catch (error) {
    throw mapAxiosError(error);
  }
};

export const fetchCurrentByCoords = async (lat, lon) => {
  try {
    const { data } = await client.get('/data/2.5/weather', {
      params: {
        lat,
        lon,
        appid: env.openWeatherApiKey,
        units: 'metric',
      },
    });
    return data;
  } catch (error) {
    throw mapAxiosError(error);
  }
};
