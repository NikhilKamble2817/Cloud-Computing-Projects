'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { storage } from '../lib/storage';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [auth, setAuth] = useState({ token: null, user: null });
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    setAuth(storage.get('auth', { token: null, user: null }));
    setCart(storage.get('cart', []));
    setWishlist(storage.get('wishlist', []));
  }, []);

  useEffect(() => storage.set('auth', auth), [auth]);
  useEffect(() => storage.set('cart', cart), [cart]);
  useEffect(() => storage.set('wishlist', wishlist), [wishlist]);

  const value = useMemo(() => ({ auth, setAuth, cart, setCart, wishlist, setWishlist }), [auth, cart, wishlist]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
