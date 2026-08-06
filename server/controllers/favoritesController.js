import { sendSuccess } from '../utils/apiResponse.js';
import * as favoritesService from '../services/favoritesService.js';

export const listFavorites = async (req, res) => {
  const data = await favoritesService.getAllFavorites();
  sendSuccess(res, data);
};

export const addFavorite = async (req, res) => {
  const data = await favoritesService.addFavorite(req.body);
  sendSuccess(res, data, 201);
};

export const deleteFavorite = async (req, res) => {
  const data = await favoritesService.removeFavorite(req.params.id);
  sendSuccess(res, data);
};
