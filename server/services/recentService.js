import { RecentSearch } from '../models/RecentSearch.js';

const MAX_RECENT = 10;

const normalizeCity = (city) => city.trim();
const normalizeCountry = (country) => country.trim().toUpperCase();

export const getRecentSearches = async () => {
  return RecentSearch.find().sort({ searchedAt: -1 }).limit(MAX_RECENT).lean();
};

export const saveRecentSearch = async ({ city, country }) => {
  const normalizedCity = normalizeCity(city);
  const normalizedCountry = normalizeCountry(country);

  await RecentSearch.findOneAndUpdate(
    { city: normalizedCity, country: normalizedCountry },
    { searchedAt: new Date() },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  const count = await RecentSearch.countDocuments();
  if (count > MAX_RECENT) {
    const oldest = await RecentSearch.find()
      .sort({ searchedAt: 1 })
      .limit(count - MAX_RECENT)
      .select('_id');
    const ids = oldest.map((doc) => doc._id);
    await RecentSearch.deleteMany({ _id: { $in: ids } });
  }

  return getRecentSearches();
};
