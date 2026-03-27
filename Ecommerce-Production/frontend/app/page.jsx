'use client';

import { useEffect, useMemo, useState } from 'react';
import Filters from '../components/Filters';
import ProductCard from '../components/ProductCard';
import { request } from '../lib/api';

export default function HomePage() {
  const [filters, setFilters] = useState({ q: '', category: '', minRating: 0, maxPrice: 99999 });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const query = useMemo(() => new URLSearchParams({
    q: filters.q,
    category: filters.category,
    minRating: filters.minRating,
    maxPrice: filters.maxPrice
  }).toString(), [filters]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await request(`/products?${query}`);
        setProducts(res.data);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [query]);

  return (
    <section className="space-y-5">
      <div className="card bg-gradient-to-r from-brand-900 to-brand-700 p-8 text-white">
        <h1 className="text-3xl font-bold">Find Everything You Need</h1>
        <p className="mt-2 text-sm text-blue-100">Smart recommendations, dynamic pricing, and lightning-fast checkout.</p>
      </div>
      <Filters filters={filters} setFilters={setFilters} />
      {loading ? <p>Loading products...</p> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => <ProductCard key={product._id} product={product} />)}
        </div>
      )}
    </section>
  );
}
