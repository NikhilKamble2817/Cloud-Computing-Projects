'use client';

import ProductCard from '../../components/ProductCard';
import { useApp } from '../../components/AppProvider';

export default function WishlistPage() {
  const { wishlist } = useApp();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Wishlist</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {wishlist.map((product) => <ProductCard key={product._id} product={product} />)}
      </div>
    </div>
  );
}
