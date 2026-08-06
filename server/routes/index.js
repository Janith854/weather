import { Router } from 'express';
import weatherRoutes from './weatherRoutes.js';
import forecastRoutes from './forecastRoutes.js';
import favoritesRoutes from './favoritesRoutes.js';
import recentRoutes from './recentRoutes.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({ success: true, message: 'WeatherSphere API is running' });
});

router.use('/weather', weatherRoutes);
router.use('/forecast', forecastRoutes);
router.use('/favorites', favoritesRoutes);
router.use('/recent', recentRoutes);

export default router;
