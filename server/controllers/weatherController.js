import { sendSuccess } from '../utils/apiResponse.js';
import * as weatherService from '../services/weatherService.js';

export const getCurrentWeather = async (req, res) => {
  const city = decodeURIComponent(req.params.city);
  const data = await weatherService.getCurrentWeather(city);
  sendSuccess(res, data);
};

export const getForecast = async (req, res) => {
  const city = decodeURIComponent(req.params.city);
  const data = await weatherService.getForecast(city);
  sendSuccess(res, data);
};
