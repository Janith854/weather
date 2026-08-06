import apiClient from './apiClient.js';

export const getFavorites = async () => {
  const { data } = await apiClient.get('/favorites');
  return data.data;
};

export const addFavorite = async (payload) => {
  const { data } = await apiClient.post('/favorites', payload);
  return data.data;
};

export const removeFavorite = async (id) => {
  const { data } = await apiClient.delete(`/favorites/${id}`);
  return data.data;
};
