import express from 'express';
import { allOrders, checkout, myOrders, trackOrder } from '../controllers/orderController.js';
import { adminOnly, protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/checkout', protect, checkout);
router.get('/my', protect, myOrders);
router.get('/track/:orderId', protect, trackOrder);
router.get('/admin/all', protect, adminOnly, allOrders);

export default router;
