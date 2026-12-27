const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

let accessToken = null; // kept in memory only, never in localStorage
let pending = null;

async function send(path, { method = 'GET', body } = {}) {
  const isForm = typeof FormData !== 'undefined' && body instanceof FormData;
  const res = await fetch(`${API}${path}`, {
    method,
    credentials: 'include',
    headers: {
      ...(body && !isForm && { 'Content-Type': 'application/json' }),
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    },
    body: isForm ? body : body && JSON.stringify(body),
  });
  const data = res.status === 204 ? {} : await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data.details?.map((d) => `${d.field}: ${d.message}`).join(', ') || data.message || 'Request failed';
    throw Object.assign(new Error(message), { status: res.status });
  }
  if (data.accessToken) accessToken = data.accessToken;
  return data;
}

// A refresh token works only once, so parallel calls share one request
export const restoreSession = () =>
  (pending ||= send('/auth/refresh', { method: 'POST' }).finally(() => (pending = null)));

export async function api(path, options) {
  try {
    return await send(path, options);
  } catch (err) {
    if (err.status !== 401 || path.startsWith('/auth/')) throw err;
    await restoreSession();
    return send(path, options);
  }
}

export async function logout() {
  await send('/auth/logout', { method: 'POST' }).catch(() => {});
  accessToken = null;
}
