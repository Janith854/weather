import { sendSuccess } from '../utils/apiResponse.js';
import * as recentService from '../services/recentService.js';

export const listRecent = async (req, res) => {
  const data = await recentService.getRecentSearches();
  sendSuccess(res, data);
};

export const saveRecent = async (req, res) => {
  const data = await recentService.saveRecentSearch(req.body);
  sendSuccess(res, data, 201);
};
