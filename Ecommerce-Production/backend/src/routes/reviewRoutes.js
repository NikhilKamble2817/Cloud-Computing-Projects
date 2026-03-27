import express from 'express';
import { upsertReview } from '../controllers/reviewController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();
router.post('/', protect, upsertReview);

export default router;
