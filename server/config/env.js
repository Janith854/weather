import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const required = ['MONGO_URI', 'OPENWEATHER_API_KEY'];

for (const key of required) {
  if (!process.env[key]) {
    console.warn(`Warning: ${key} is not set in server/.env`);
  }
}

export const env = {
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || '',
  openWeatherApiKey: process.env.OPENWEATHER_API_KEY || '',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  nodeEnv: process.env.NODE_ENV || 'development',
};
