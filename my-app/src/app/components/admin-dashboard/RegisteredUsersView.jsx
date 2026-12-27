'use client';

import { useEffect, useState } from 'react';
import { api } from '../../lib/api';

const ROLES = { farmer: 'Farmers', veterinarian: 'Veterinarians', extension_officer: 'Extension Officers', admin: 'Admins' };
const card = 'rounded-2xl border border-outline-variant bg-surface-container-lowest p-4';
const field = 'rounded-lg border border-outline-variant bg-surface px-3 py-2 text-sm';

export function RegisteredUsersView() {
  const [query, setQuery] = useState({ q: '', role: '', page: 1 });
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true; // ignore answers that arrive after a newer search
    const timer = setTimeout(() => {
      api(`/admin/users?${new URLSearchParams(query)}`)
        .then((result) => active && (setData(result), setError('')))
        .catch((err) => active && setError(err.message));
    }, 300);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  const change = (patch) => setQuery((old) => ({ ...old, page: 1, ...patch }));

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-on-surface">Registered Users</h2>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {[['Total', data?.total], ...Object.entries(ROLES).map(([key, label]) => [label, data && (data.byRole[key] || 0)])].map(
          ([label, value]) => (
            <div key={label} className={card}>
              <p className="text-xs text-on-surface-variant">{label}</p>
              <p className="text-2xl font-bold text-primary">{value ?? '…'}</p>
            </div>
          ),
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <input aria-label="Search users" placeholder="Name, mobile, district or email" value={query.q}
          onChange={(e) => change({ q: e.target.value })} className={`${field} flex-1 min-w-48`} />
        <select aria-label="Filter by role" value={query.role} onChange={(e) => change({ role: e.target.value })} className={field}>
          <option value="">All roles</option>
          {Object.entries(ROLES).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>

      {error && <p role="alert" className="text-error">{error}</p>}

      <div className={`${card} overflow-x-auto`}>
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-on-surface-variant">
              {['Name', 'Mobile / Email', 'Role', 'District', 'Joined'].map((h) => (
                <th key={h} className="p-2">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.users.map((u) => (
              <tr key={u.id} className="border-t border-outline-variant">
                <td className="p-2 font-semibold">{u.fullName}</td>
                <td className="p-2">{u.mobileNumber ? `+880 ${u.mobileNumber}` : u.email}</td>
                <td className="p-2 capitalize">{u.role.replace('_', ' ')}</td>
                <td className="p-2">{u.district || '-'}</td>
                <td className="p-2">{new Date(u.createdAt).toLocaleDateString('en-GB')}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {data && data.users.length === 0 && <p className="p-4 text-center">No users found.</p>}
      </div>

      {data && (
        <div className="flex items-center justify-between text-sm">
          <button type="button" disabled={data.page <= 1} onClick={() => change({ page: data.page - 1 })} className="underline disabled:opacity-40">Previous</button>
          <span>Page {data.page} of {data.totalPages}</span>
          <button type="button" disabled={data.page >= data.totalPages} onClick={() => change({ page: data.page + 1 })} className="underline disabled:opacity-40">Next</button>
        </div>
      )}
    </div>
  );
}
