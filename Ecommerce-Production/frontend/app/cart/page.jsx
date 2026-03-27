'use client';

import Link from 'next/link';
import { useApp } from '../../components/AppProvider';

export default function CartPage() {
  const { cart, setCart } = useApp();
  const subtotal = cart.reduce((sum, item) => sum + item.quantity * item.dynamicPrice, 0);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Cart</h1>
      {cart.map((item) => (
        <div key={item._id} className="card flex items-center justify-between p-4">
          <div>
            <p className="font-semibold">{item.title}</p>
            <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
          </div>
          <div className="text-right">
            <p className="font-bold">${(item.quantity * item.dynamicPrice).toFixed(2)}</p>
            <button type="button" className="text-sm text-rose-500" onClick={() => setCart(cart.filter((c) => c._id !== item._id))}>Remove</button>
          </div>
        </div>
      ))}
      <div className="card p-4">
        <p className="text-lg font-semibold">Subtotal: ${subtotal.toFixed(2)}</p>
        <Link href="/orders" className="mt-3 inline-block rounded-xl bg-brand-600 px-4 py-2 text-white">Proceed to Checkout</Link>
      </div>
    </div>
  );
}
