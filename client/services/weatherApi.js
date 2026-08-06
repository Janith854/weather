import apiClient from './apiClient.js';

export const fetchCurrentWeather = async (city) => {
  const { data } = await apiClient.get(`/weather/${encodeURIComponent(city)}`);
  return data.data;
};

export const fetchForecast = async (city) => {
  const { data } = await apiClient.get(`/forecast/${encodeURIComponent(city)}`);
  return data.data;
};
