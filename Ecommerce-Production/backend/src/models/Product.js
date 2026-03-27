import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  brand: String,
  category: { type: String, required: true, index: true },
  tags: [String],
  images: [{ type: String }],
  basePrice: { type: Number, required: true },
  dynamicPrice: { type: Number, required: true },
  stock: { type: Number, required: true, default: 0 },
  avgRating: { type: Number, default: 0 },
  reviewsCount: { type: Number, default: 0 },
  attributes: { type: Map, of: String },
  isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

productSchema.index({ title: 'text', description: 'text', tags: 'text' });

export default mongoose.model('Product', productSchema);
