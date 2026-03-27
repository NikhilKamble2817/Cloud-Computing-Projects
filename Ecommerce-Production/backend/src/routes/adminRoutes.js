import express from 'express';
import { dashboardStats, listUsers } from '../controllers/adminController.js';
import { adminOnly, protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/stats', protect, adminOnly, dashboardStats);
router.get('/users', protect, adminOnly, listUsers);

export default router;
