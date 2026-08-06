import mongoose from 'mongoose';

const favoriteSchema = new mongoose.Schema(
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
    lat: {
      type: Number,
      required: true,
    },
    lon: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: 'favorites',
  }
);

favoriteSchema.index({ city: 1, country: 1 }, { unique: true });

export const Favorite = mongoose.model('Favorite', favoriteSchema);
