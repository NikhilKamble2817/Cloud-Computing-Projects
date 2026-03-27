import 'dotenv/config';
import mongoose from 'mongoose';
import slugify from 'slugify';
import { connectDB } from '../config/db.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { calculateDynamicPrice } from '../services/pricingService.js';

const products = [
  {
    title: 'Noise Cancelling Headphones X1',
    description: 'Premium wireless headphones with adaptive ANC and 40h battery life.',
    brand: 'SonicPro',
    category: 'Electronics',
    tags: ['headphones', 'wireless', 'audio'],
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e'],
    basePrice: 149.99,
    stock: 75,
    isFeatured: true
  },
  {
    title: 'Ergonomic Office Chair Pro',
    description: 'Lumbar support, breathable mesh, and 3D armrest for long work sessions.',
    brand: 'ErgoFlex',
    category: 'Furniture',
    tags: ['office', 'chair', 'ergonomic'],
    images: ['https://images.unsplash.com/photo-1580480055273-228ff5388ef8'],
    basePrice: 219.99,
    stock: 32,
    isFeatured: true
  }
];

const seed = async () => {
  await connectDB();
  await Promise.all([Product.deleteMany({}), User.deleteMany({})]);

  await User.create({ name: 'Admin', email: 'admin@shop.com', password: 'Admin@123', role: 'admin' });
  await User.create({ name: 'Demo User', email: 'demo@shop.com', password: 'Demo@123' });

  const docs = products.map((p) => ({
    ...p,
    slug: slugify(p.title, { lower: true, strict: true }),
    dynamicPrice: calculateDynamicPrice({ basePrice: p.basePrice, stock: p.stock, avgRating: 4.4, demandScore: 0.75 })
  }));

  await Product.insertMany(docs);
  console.log('Seed complete');
  await mongoose.connection.close();
};

seed();
