import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import * as weatherController from '../controllers/weatherController.js';
import {
  validateCityParam,
  handleValidation,
} from '../validators/cityValidator.js';

const router = Router();

router.get(
  '/:city',
  validateCityParam,
  handleValidation,
  asyncHandler(weatherController.getCurrentWeather)
);

export default router;
