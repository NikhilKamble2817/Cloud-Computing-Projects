'use client';

import { useEffect, useState } from 'react';
import { request } from '../../lib/api';
import { useApp } from '../../components/AppProvider';

export default function OrdersPage() {
  const { auth, cart, setCart } = useApp();
  const [orders, setOrders] = useState([]);
  const [address, setAddress] = useState({ fullName: '', line1: '', city: '', state: '', zip: '', country: 'USA', phone: '' });

  const loadOrders = async () => {
    if (!auth.token) return;
    const res = await request('/orders/my', { token: auth.token });
    setOrders(res.data);
  };

  useEffect(() => { loadOrders(); }, [auth.token]);

  const checkout = async () => {
    if (!auth.token) return alert('Please login first');
    await request('/orders/checkout', {
      token: auth.token,
      method: 'POST',
      body: JSON.stringify({ shippingAddress: address, paymentMethod: 'card' })
    });
    setCart([]);
    loadOrders();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="card p-4">
        <h2 className="text-lg font-semibold">Checkout</h2>
        <div className="mt-3 grid gap-2">
          {Object.keys(address).map((key) => (
            <input
              key={key}
              className="rounded-xl border px-3 py-2"
              placeholder={key}
              value={address[key]}
              onChange={(e) => setAddress({ ...address, [key]: e.target.value })}
            />
          ))}
        </div>
        <button type="button" className="mt-4 rounded-xl bg-brand-600 px-4 py-2 text-white" onClick={checkout} disabled={!cart.length}>
          Simulate Payment & Place Order
        </button>
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Order Tracking</h2>
        {orders.map((order) => (
          <div key={order._id} className="card p-4">
            <p className="font-semibold">Order #{order._id.slice(-6).toUpperCase()}</p>
            <p className="text-sm text-slate-500">Status: {order.status}</p>
            <p className="text-sm text-slate-500">Total: ${order.total}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
