'use client';

import { useState } from 'react';
import { request } from '../../lib/api';
import { useApp } from '../../components/AppProvider';

export default function AuthPage() {
  const { setAuth } = useApp();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/signup';
      const payload = mode === 'login' ? { email: form.email, password: form.password } : form;
      const res = await request(endpoint, { method: 'POST', body: JSON.stringify(payload) });
      setAuth({ token: res.token, user: res.user });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mx-auto max-w-md card p-6">
      <h1 className="text-xl font-bold">{mode === 'login' ? 'Login' : 'Create Account'}</h1>
      <form onSubmit={submit} className="mt-4 space-y-3">
        {mode === 'signup' && <input className="w-full rounded-xl border px-3 py-2" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />}
        <input className="w-full rounded-xl border px-3 py-2" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="w-full rounded-xl border px-3 py-2" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="text-sm text-rose-500">{error}</p>}
        <button className="w-full rounded-xl bg-brand-600 py-2 text-white" type="submit">Continue</button>
      </form>
      <button type="button" className="mt-3 text-sm text-brand-700" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
        Switch to {mode === 'login' ? 'signup' : 'login'}
      </button>
    </div>
  );
}
