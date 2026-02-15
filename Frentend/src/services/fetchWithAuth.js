const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

async function tryRefresh() {
  try {
    const res = await fetch(`${API_URL}/auth/refresh-token`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    if (!res.ok) return false;
    await res.json().catch(() => null);
    return true;
  } catch (e) {
    return false;
  }
}

export default async function authFetch(input, init = {}) {
  init.credentials = 'include';
  init.headers = { ...(init.headers || {}), 'Content-Type': init.headers?.['Content-Type'] || 'application/json' };

  let res = await fetch(input, init);

  if (res.status === 401) {
    // Try to refresh once
    const refreshed = await tryRefresh();
    if (!refreshed) {
      // propagate original 401
      return res;
    }

    // Retry original request after refresh
    res = await fetch(input, init);
  }

  return res;
}
