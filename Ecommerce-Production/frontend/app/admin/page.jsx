'use client';

import { useEffect, useState } from 'react';
import { request } from '../../lib/api';
import { useApp } from '../../components/AppProvider';

const empty = { title: '', description: '', category: 'Electronics', basePrice: 0, stock: 0, images: ['https://images.unsplash.com/photo-1517336714739-489689fd1ca8'] };

export default function AdminPage() {
  const { auth } = useApp();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);

  const load = async () => {
    if (!auth.token) return;
    const [statsRes, usersRes, productRes] = await Promise.all([
      request('/admin/stats', { token: auth.token }),
      request('/admin/users', { token: auth.token }),
      request('/products')
    ]);
    setStats(statsRes.data);
    setUsers(usersRes.data);
    setProducts(productRes.data);
  };

  useEffect(() => { load(); }, [auth.token]);

  const save = async (e) => {
    e.preventDefault();
    await request('/products', { token: auth.token, method: 'POST', body: JSON.stringify({ ...form, images: form.images }) });
    setForm(empty);
    load();
  };

  if (!auth.user || auth.user.role !== 'admin') return <p>Admin access required. Login with admin account.</p>;

  return (
    <div className="space-y-6">
      {stats && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card p-4"><p className="text-sm text-slate-500">Users</p><p className="text-2xl font-bold">{stats.users}</p></div>
          <div className="card p-4"><p className="text-sm text-slate-500">Products</p><p className="text-2xl font-bold">{stats.products}</p></div>
          <div className="card p-4"><p className="text-sm text-slate-500">Orders</p><p className="text-2xl font-bold">{stats.orders}</p></div>
          <div className="card p-4"><p className="text-sm text-slate-500">Revenue</p><p className="text-2xl font-bold">${stats.revenue.toFixed(2)}</p></div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={save} className="card space-y-3 p-4">
          <h2 className="text-lg font-semibold">Add Product</h2>
          <input className="w-full rounded-xl border px-3 py-2" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <textarea className="w-full rounded-xl border px-3 py-2" rows={4} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input className="w-full rounded-xl border px-3 py-2" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <input className="w-full rounded-xl border px-3 py-2" type="number" placeholder="Base Price" value={form.basePrice} onChange={(e) => setForm({ ...form, basePrice: Number(e.target.value) })} />
          <input className="w-full rounded-xl border px-3 py-2" type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} />
          <button className="rounded-xl bg-brand-600 px-4 py-2 text-white" type="submit">Save Product</button>
        </form>

        <div className="space-y-3">
          <div className="card p-4">
            <h2 className="text-lg font-semibold">Users</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {users.slice(0, 8).map((u) => <li key={u._id}>{u.name} ({u.email})</li>)}
            </ul>
          </div>
          <div className="card p-4">
            <h2 className="text-lg font-semibold">Product Catalog</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {products.slice(0, 8).map((p) => <li key={p._id}>{p.title} — ${p.dynamicPrice}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
