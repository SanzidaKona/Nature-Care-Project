'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { api, restoreSession } from '../lib/api';

const card = 'rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 space-y-2';
const field = 'w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-sm';
const button = 'rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-on-primary';

export default function MyAppointments() {
  const [user, setUser] = useState(undefined); // undefined = still checking
  const [items, setItems] = useState([]);
  const [notices, setNotices] = useState([]);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const [a, n] = await Promise.all([api('/appointments'), api('/notifications')]);
      setItems(a.appointments);
      setNotices(n.notifications);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    restoreSession()
      .then(({ user: u }) => {
        setUser(u);
        load();
      })
      .catch(() => setUser(null));
  }, [load]);

  const send = async (path, method, body) => {
    try {
      await api(path, { method, body });
      await load();
    } catch (err) {
      window.alert(err.message);
    }
  };

  const prescribe = (event, id) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const medicines = String(form.get('medicines'))
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((name) => ({ name }));
    send(`/appointments/${id}/prescription`, 'PUT', {
      diagnosis: form.get('diagnosis'),
      medicines,
      advice: form.get('advice'),
    });
  };

  if (user === undefined) return <p className="p-10 text-center">Loading…</p>;
  if (!user) {
    return (
      <p className="p-10 text-center">
        Please <Link href="/register-account" className="underline">sign in</Link> to see your appointments.
      </p>
    );
  }
  const isDoctor = user.role === 'veterinarian';

  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-8">
      <h1 className="text-2xl font-bold">My Appointments</h1>
      {error && <p role="alert" className="text-error">{error}</p>}
      {!error && items.length === 0 && <p>No appointments yet.</p>}

      {items.map((a) => {
        const open = a.status === 'pending' || a.status === 'confirmed';
        return (
          <div key={a.id} className={card}>
            <p className="font-bold">{a.code} · <span className="capitalize">{a.status}</span></p>
            <p className="text-sm">{isDoctor ? `Farmer: ${a.farmerName}` : `Doctor: ${a.doctorName}`} · {a.animalName} · {a.slot}</p>
            <p className="text-sm text-on-surface-variant">{a.symptoms}</p>
            {a.attachmentUrl && <a href={a.attachmentUrl} target="_blank" rel="noreferrer" className="text-sm underline">View attachment</a>}
            {open && (
              <div className="flex flex-wrap gap-2">
                <a href={a.jitsiLink} target="_blank" rel="noreferrer" className={button}>Join video call</a>
                {isDoctor && a.status === 'pending' && (
                  <button type="button" className={button} onClick={() => send(`/appointments/${a.id}/status`, 'PATCH', { status: 'confirmed' })}>Confirm</button>
                )}
                <button type="button" className="text-sm underline" onClick={() => send(`/appointments/${a.id}/status`, 'PATCH', { status: 'cancelled' })}>Cancel</button>
              </div>
            )}
            {a.prescription?.diagnosis && (
              <div className="rounded-lg bg-surface-container p-3 text-sm">
                <p><b>Diagnosis:</b> {a.prescription.diagnosis}</p>
                <p><b>Medicines:</b> {a.prescription.medicines.map((m) => m.name).join(', ') || '-'}</p>
                <p><b>Advice:</b> {a.prescription.advice || '-'}</p>
              </div>
            )}
            {isDoctor && a.status === 'confirmed' && (
              <form onSubmit={(e) => prescribe(e, a.id)} className="space-y-2">
                <input name="diagnosis" required placeholder="Diagnosis" className={field} />
                <textarea name="medicines" placeholder="Medicines (one per line)" className={field} />
                <textarea name="advice" placeholder="Advice" className={field} />
                <button type="submit" className={button}>Save prescription</button>
              </form>
            )}
          </div>
        );
      })}

      {notices.length > 0 && <h2 className="pt-4 text-xl font-bold">Alerts</h2>}
      {notices.map((n) => (
        <div key={n.id} className={card}>
          <p className={n.read ? '' : 'font-bold'}>{n.title}</p>
          <p className="text-sm">{n.message}</p>
          {!n.read && <button type="button" className="text-sm underline" onClick={() => send(`/notifications/${n.id}/read`, 'POST')}>Mark as read</button>}
        </div>
      ))}
    </div>
  );
}
