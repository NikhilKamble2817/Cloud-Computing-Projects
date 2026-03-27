import slugify from 'slugify';
import Product from '../models/Product.js';
import Review from '../models/Review.js';
import { asyncHandler } from '../middlewares/asyncHandler.js';
import { calculateDynamicPrice } from '../services/pricingService.js';
import { getRecommendations } from '../services/recommendationService.js';

export const listProducts = asyncHandler(async (req, res) => {
  const { q, category, minPrice = 0, maxPrice = 999999, minRating = 0, page = 1, limit = 12, sort = '-createdAt' } = req.query;
  const query = {
    dynamicPrice: { $gte: Number(minPrice), $lte: Number(maxPrice) },
    avgRating: { $gte: Number(minRating) }
  };
  if (q) query.$text = { $search: q };
  if (category) query.category = category;

  const products = await Product.find(query)
    .sort(sort)
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));

  const total = await Product.countDocuments(query);
  res.json({ success: true, data: products, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
});

export const productDetail = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug });
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  const reviews = await Review.find({ product: product._id }).populate('user', 'name');
  res.json({ success: true, data: { product, reviews } });
});

export const createProduct = asyncHandler(async (req, res) => {
  const payload = req.body;
  const slug = slugify(payload.title, { lower: true, strict: true });
  const dynamicPrice = calculateDynamicPrice({ basePrice: payload.basePrice, stock: payload.stock, avgRating: 4, demandScore: Math.random() });
  const product = await Product.create({ ...payload, slug, dynamicPrice });
  res.status(201).json({ success: true, data: product });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const payload = req.body;
  if (payload.title) payload.slug = slugify(payload.title, { lower: true, strict: true });

  if (payload.basePrice || payload.stock) {
    const current = await Product.findById(req.params.id);
    payload.dynamicPrice = calculateDynamicPrice({
      basePrice: payload.basePrice ?? current.basePrice,
      stock: payload.stock ?? current.stock,
      avgRating: current.avgRating,
      demandScore: Math.random()
    });
  }

  const product = await Product.findByIdAndUpdate(req.params.id, payload, { new: true });
  res.json({ success: true, data: product });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Deleted' });
});

export const recommendProducts = asyncHandler(async (req, res) => {
  const recommendations = await getRecommendations(req.user._id);
  res.json({ success: true, data: recommendations });
});
