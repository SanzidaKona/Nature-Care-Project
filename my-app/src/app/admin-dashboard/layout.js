'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api, logout as endSession, restoreSession } from '../lib/api';

export default function AdminLayout({ children }) {
  const [state, setState] = useState({ loading: true, user: null });
  const [error, setError] = useState('');

  useEffect(() => {
    restoreSession()
      .then(({ user }) => setState({ loading: false, user }))
      .catch(() => setState({ loading: false, user: null }));
  }, []);

  if (state.loading) return <p className="p-10 text-center">Checking access…</p>;
  if (state.user?.role === 'admin') return children;

  const login = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError('');
    try {
      const { user } = await api('/auth/login', {
        method: 'POST',
        body: { mobileNumber: form.get('mobileNumber'), password: form.get('password') },
      });
      setState({ loading: false, user });
    } catch (err) {
      setError(err.message);
    }
  };

  const logout = async () => {
    await endSession();
    setState({ loading: false, user: null });
  };

  const field = 'w-full rounded-lg border border-outline-variant bg-surface px-3 py-2';

  return (
    <div className="mx-auto max-w-sm px-4 py-24 space-y-4 text-center">
      {state.user ? (
        <>
          <h1 className="text-xl font-bold">Access denied</h1>
          <p>This page is only for administrators.</p>
          <button type="button" onClick={logout} className="underline">Sign out</button>
        </>
      ) : (
        <form onSubmit={login} className="space-y-3">
          <h1 className="text-xl font-bold">Admin sign in</h1>
          <input name="mobileNumber" required placeholder="1XXXXXXXXX (without +880)" className={field} />
          <input name="password" type="password" required placeholder="Password" className={field} />
          {error && <p role="alert" className="text-error">{error}</p>}
          <button type="submit" className="w-full rounded-lg bg-primary px-3 py-2 text-on-primary">Sign in</button>
        </form>
      )}
      <Link href="/" className="block underline">Back to home</Link>
    </div>
  );
}
