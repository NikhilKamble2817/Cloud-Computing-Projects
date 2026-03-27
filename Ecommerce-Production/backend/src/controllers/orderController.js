import Cart from '../models/Cart.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { asyncHandler } from '../middlewares/asyncHandler.js';

const calcTotals = (items) => {
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const shippingFee = subtotal > 100 ? 0 : 9.99;
  const tax = Number((subtotal * 0.08).toFixed(2));
  const total = Number((subtotal + shippingFee + tax).toFixed(2));
  return { subtotal, shippingFee, tax, total };
};

export const checkout = asyncHandler(async (req, res) => {
  const { shippingAddress, paymentMethod = 'card' } = req.body;
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
  if (!cart || !cart.items.length) return res.status(400).json({ success: false, message: 'Cart empty' });

  const items = cart.items.map((entry) => ({
    product: entry.product._id,
    title: entry.product.title,
    image: entry.product.images[0],
    quantity: entry.quantity,
    unitPrice: entry.product.dynamicPrice
  }));

  for (const item of cart.items) {
    await Product.findByIdAndUpdate(item.product._id, { $inc: { stock: -item.quantity } });
  }

  const totals = calcTotals(items);
  const order = await Order.create({
    user: req.user._id,
    items,
    shippingAddress,
    payment: { method: paymentMethod, status: 'paid', transactionId: `TXN-${Date.now()}` },
    ...totals
  });

  cart.items = [];
  await cart.save();

  res.status(201).json({ success: true, data: order });
});

export const myOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, data: orders });
});

export const trackOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.orderId, user: req.user._id });
  if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
  res.json({ success: true, data: { orderId: order._id, status: order.status, updatedAt: order.updatedAt } });
});

export const allOrders = asyncHandler(async (_req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json({ success: true, data: orders });
});
