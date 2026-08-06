import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import * as recentController from '../controllers/recentController.js';
import {
  validateRecentBody,
  handleValidation,
} from '../validators/cityValidator.js';

const router = Router();

router.get('/', asyncHandler(recentController.listRecent));

router.post(
  '/',
  validateRecentBody,
  handleValidation,
  asyncHandler(recentController.saveRecent)
);

export default router;
