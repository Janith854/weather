import apiClient from './apiClient.js';

export const getRecentSearches = async () => {
  const { data } = await apiClient.get('/recent');
  return data.data;
};

export const saveRecentSearch = async (payload) => {
  const { data } = await apiClient.post('/recent', payload);
  return data.data;
};
