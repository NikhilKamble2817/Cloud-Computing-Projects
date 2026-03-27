import express from 'express';
import {
  createProduct,
  deleteProduct,
  listProducts,
  productDetail,
  recommendProducts,
  updateProduct
} from '../controllers/productController.js';
import { adminOnly, protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', listProducts);
router.get('/recommendations', protect, recommendProducts);
router.get('/:slug', productDetail);
router.post('/', protect, adminOnly, createProduct);
router.put('/:id', protect, adminOnly, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

export default router;
