import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  title: String,
  image: String,
  quantity: Number,
  unitPrice: Number
}, { _id: false });

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [orderItemSchema],
  shippingAddress: {
    fullName: String,
    line1: String,
    city: String,
    state: String,
    zip: String,
    country: String,
    phone: String
  },
  payment: {
    method: { type: String, default: 'card' },
    status: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
    transactionId: String
  },
  status: {
    type: String,
    enum: ['processing', 'packed', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'],
    default: 'processing'
  },
  subtotal: Number,
  shippingFee: Number,
  tax: Number,
  total: Number
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
