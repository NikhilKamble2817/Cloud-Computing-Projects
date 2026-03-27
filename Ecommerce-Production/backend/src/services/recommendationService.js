import Product from '../models/Product.js';
import Order from '../models/Order.js';

export const getRecommendations = async (userId, limit = 8) => {
  const recentOrders = await Order.find({ user: userId }).sort({ createdAt: -1 }).limit(5).lean();
  const categories = recentOrders.flatMap((o) => o.items?.map((i) => i.title) || []);

  if (!categories.length) {
    return Product.find({ isFeatured: true }).sort({ avgRating: -1 }).limit(limit);
  }

  return Product.find({ $or: [{ category: { $in: categories } }, { isFeatured: true }] })
    .sort({ avgRating: -1, reviewsCount: -1 })
    .limit(limit);
};
