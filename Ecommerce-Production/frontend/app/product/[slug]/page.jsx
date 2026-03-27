'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { request } from '../../../lib/api';
import { useApp } from '../../../components/AppProvider';

export default function ProductDetailPage() {
  const params = useParams();
  const { cart, setCart } = useApp();
  const [data, setData] = useState(null);
  const [review, setReview] = useState({ rating: 5, title: '', comment: '' });

  useEffect(() => {
    request(`/products/${params.slug}`).then((res) => setData(res.data));
  }, [params.slug]);

  if (!data) return <p>Loading...</p>;

  const { product, reviews } = data;
  const addToCart = () => {
    const exists = cart.find((item) => item._id === product._id);
    if (exists) setCart(cart.map((item) => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item));
    else setCart([...cart, { ...product, quantity: 1 }]);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="card relative h-96 overflow-hidden">
        <Image src={product.images?.[0]} alt={product.title} fill className="object-cover" />
      </div>
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p className="text-slate-600">{product.description}</p>
        <p className="text-2xl font-bold text-brand-700">${product.dynamicPrice}</p>
        <button type="button" className="rounded-xl bg-brand-600 px-4 py-2 text-white" onClick={addToCart}>Add to cart</button>
        <div className="card p-4">
          <h3 className="mb-2 font-semibold">Write Review</h3>
          <form className="grid gap-2">
            <input className="rounded-xl border px-3 py-2" placeholder="Title" value={review.title} onChange={(e) => setReview({ ...review, title: e.target.value })} />
            <textarea className="rounded-xl border px-3 py-2" rows={3} placeholder="Comment" value={review.comment} onChange={(e) => setReview({ ...review, comment: e.target.value })} />
            <p className="text-xs text-slate-500">Wire this form to <code>/api/reviews</code> with JWT token.</p>
          </form>
        </div>
        <div className="space-y-3">
          <h3 className="font-semibold">Customer Reviews ({reviews.length})</h3>
          {reviews.map((r) => (
            <div key={r._id} className="card p-3">
              <p className="font-medium">{r.title || 'Review'}</p>
              <p className="text-xs text-slate-500">by {r.user?.name} • {r.rating}/5</p>
              <p className="text-sm">{r.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
