import mongoose from 'mongoose';

const recentSearchSchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: true,
      trim: true,
    },
    country: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },
    searchedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    collection: 'recentSearches',
  }
);

recentSearchSchema.index({ city: 1, country: 1 }, { unique: true });

export const RecentSearch = mongoose.model('RecentSearch', recentSearchSchema);
