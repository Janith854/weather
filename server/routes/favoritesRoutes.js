import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import * as favoritesController from '../controllers/favoritesController.js';
import {
  validateFavoriteBody,
  validateMongoIdParam,
  handleValidation,
} from '../validators/cityValidator.js';

const router = Router();

router.get('/', asyncHandler(favoritesController.listFavorites));

router.post(
  '/',
  validateFavoriteBody,
  handleValidation,
  asyncHandler(favoritesController.addFavorite)
);

router.delete(
  '/:id',
  validateMongoIdParam,
  handleValidation,
  asyncHandler(favoritesController.deleteFavorite)
);

export default router;
