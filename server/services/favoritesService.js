import { Favorite } from '../models/Favorite.js';
import { fetchCurrentWeather } from './openWeatherService.js';
import { notFoundError } from '../utils/errorFactory.js';

const normalizeCity = (city) => city.trim();
const normalizeCountry = (country) => country.trim().toUpperCase();

export const getAllFavorites = async () => {
  return Favorite.find().sort({ createdAt: -1 }).lean();
};

export const addFavorite = async ({ city, country, lat, lon }) => {
  let resolvedCity = normalizeCity(city);
  let resolvedCountry = country ? normalizeCountry(country) : null;
  let resolvedLat = lat;
  let resolvedLon = lon;

  if (!resolvedCountry || resolvedLat == null || resolvedLon == null) {
    const weather = await fetchCurrentWeather(resolvedCity);
    resolvedCity = weather.name;
    resolvedCountry = weather.sys.country;
    resolvedLat = weather.coord.lat;
    resolvedLon = weather.coord.lon;
  }

  const existing = await Favorite.findOne({
    city: resolvedCity,
    country: resolvedCountry,
  });

  if (existing) {
    return existing.toObject();
  }

  const favorite = await Favorite.create({
    city: resolvedCity,
    country: resolvedCountry,
    lat: resolvedLat,
    lon: resolvedLon,
  });

  return favorite.toObject();
};

export const removeFavorite = async (id) => {
  const deleted = await Favorite.findByIdAndDelete(id);
  if (!deleted) {
    throw notFoundError('Favorite');
  }
  return deleted.toObject();
};

export const findFavoriteByCityCountry = async (city, country) => {
  return Favorite.findOne({
    city: normalizeCity(city),
    country: normalizeCountry(country),
  }).lean();
};
