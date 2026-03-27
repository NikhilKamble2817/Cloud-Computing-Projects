import Review from '../models/Review.js';
import Product from '../models/Product.js';
import { asyncHandler } from '../middlewares/asyncHandler.js';

const refreshProductRating = async (productId) => {
  const stats = await Review.aggregate([
    { $match: { product: productId } },
    { $group: { _id: '$product', avg: { $avg: '$rating' }, count: { $sum: 1 } } }
  ]);

  const avg = stats[0]?.avg || 0;
  const count = stats[0]?.count || 0;

  await Product.findByIdAndUpdate(productId, {
    avgRating: Number(avg.toFixed(1)),
    reviewsCount: count
  });
};

export const upsertReview = asyncHandler(async (req, res) => {
  const { productId, rating, title, comment } = req.body;
  const review = await Review.findOneAndUpdate(
    { user: req.user._id, product: productId },
    { rating, title, comment },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  await refreshProductRating(productId);
  res.json({ success: true, data: review });
});
