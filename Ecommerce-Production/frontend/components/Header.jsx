'use client';

import Link from 'next/link';
import { Heart, ShoppingCart, User } from 'lucide-react';
import { useApp } from './AppProvider';

export default function Header() {
  const { auth, cart, wishlist, setAuth } = useApp();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold text-brand-700">ShopSphere</Link>
        <nav className="flex items-center gap-5 text-sm font-medium text-slate-700">
          <Link href="/">Shop</Link>
          <Link href="/orders">Orders</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/wishlist" className="flex items-center gap-1"><Heart size={16} /> {wishlist.length}</Link>
          <Link href="/cart" className="flex items-center gap-1"><ShoppingCart size={16} /> {cart.length}</Link>
          {auth.user ? (
            <button type="button" className="flex items-center gap-1" onClick={() => setAuth({ token: null, user: null })}>
              <User size={16} /> Logout
            </button>
          ) : (
            <Link href="/auth" className="flex items-center gap-1"><User size={16} /> Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
