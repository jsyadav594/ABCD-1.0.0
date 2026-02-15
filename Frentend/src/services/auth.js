// src/services/auth.js
// Auth helper: handles optional client-side state and server logout

const USER_KEY = 'user';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export function setAuth(token, user) {
  // Keep minimal client-side non-sensitive state
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getUser() {
  const user = localStorage.getItem(USER_KEY);
  return user ? JSON.parse(user) : null;
}

export function isLoggedIn() {
  // We rely on httpOnly cookie for auth; no token in localStorage
  return document.cookie.includes('accessToken=');
}

// Attempt silent refresh when access token is missing.
export async function ensureAuth() {
  if (document.cookie.includes('accessToken=')) return true;
  try {
    const res = await fetch(`${API_URL}/auth/refresh-token`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    if (!res.ok) return false;
    await res.json().catch(() => null);
    return document.cookie.includes('accessToken=');
  } catch (e) {
    return false;
  }
}

export async function logout() {
  try {
    // Request backend to clear httpOnly cookies
    await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
  } catch (e) {
    // ignore network errors - proceed to clear client state
    console.warn('Logout request failed', e);
  }

  // Remove any client-side stored user info
  try { localStorage.removeItem(USER_KEY); } catch (e) {}
}
