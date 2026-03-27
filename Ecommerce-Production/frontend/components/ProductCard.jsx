'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useApp } from './AppProvider';

export default function ProductCard({ product }) {
  const { cart, setCart, wishlist, setWishlist } = useApp();

  const inWishlist = wishlist.some((item) => item._id === product._id);
  const addToCart = () => {
    const exists = cart.find((item) => item._id === product._id);
    if (exists) {
      setCart(cart.map((item) => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  return (
    <motion.article whileHover={{ y: -5 }} className="card overflow-hidden">
      <div className="relative h-48">
        <Image src={product.images?.[0]} alt={product.title} fill className="object-cover" />
      </div>
      <div className="space-y-3 p-4">
        <Link href={`/product/${product.slug}`} className="line-clamp-2 font-semibold">{product.title}</Link>
        <div className="flex items-center justify-between text-sm">
          <span className="font-bold text-brand-700">${product.dynamicPrice}</span>
          <span className="flex items-center gap-1 text-amber-500"><Star size={14} />{product.avgRating || 0}</span>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={addToCart} className="flex-1 rounded-xl bg-brand-600 px-3 py-2 text-white hover:bg-brand-700">
            <span className="inline-flex items-center gap-1"><ShoppingCart size={15} /> Add</span>
          </button>
          <button
            type="button"
            onClick={() => setWishlist(inWishlist ? wishlist.filter((w) => w._id !== product._id) : [...wishlist, product])}
            className={`rounded-xl border px-3 py-2 ${inWishlist ? 'border-rose-300 bg-rose-50 text-rose-500' : 'border-slate-200'}`}
          >
            <Heart size={16} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
