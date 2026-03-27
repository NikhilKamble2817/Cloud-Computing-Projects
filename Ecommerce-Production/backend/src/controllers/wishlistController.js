import User from '../models/User.js';
import { asyncHandler } from '../middlewares/asyncHandler.js';

export const getWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('wishlist');
  res.json({ success: true, data: user.wishlist });
});

export const toggleWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  const user = await User.findById(req.user._id);
  const exists = user.wishlist.some((id) => id.toString() === productId);

  if (exists) user.wishlist = user.wishlist.filter((id) => id.toString() !== productId);
  else user.wishlist.push(productId);

  await user.save();
  res.json({ success: true, data: user.wishlist });
});
