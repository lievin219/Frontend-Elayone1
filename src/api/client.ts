import type { Session } from './types';

const API_URL = (import.meta.env.VITE_API_URL?.trim() || 'https://backend-elayone.onrender.com').replace(/\/$/, '');
const SESSION_KEY = import.meta.env.VITE_SESSION_KEY ?? 'elayone-session';
export const SESSION_EXPIRED_EVENT = 'elayone:session-expired';

async function safeStorageGet(key: string): Promise<string | null> {
  return window.localStorage.getItem(key);
}

async function safeStorageSet(key: string, value: string): Promise<void> {
  window.localStorage.setItem(key, value);
}

async function safeStorageDelete(key: string): Promise<void> {
  window.localStorage.removeItem(key);
}

function tokenExpiresAt(token: string): number | null {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return typeof payload.exp === 'number' ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
}

export async function getStoredSession(): Promise<Session | null> {
  const value = await safeStorageGet(SESSION_KEY);
  if (!value) return null;
  const session = JSON.parse(value) as Session;
  const expiresAt = tokenExpiresAt(session.token);
  if (!expiresAt || expiresAt <= Date.now()) {
    await signOut();
    return null;
  }
  return session;
}

export async function signOut(): Promise<void> {
  await safeStorageDelete(SESSION_KEY);
}

export function getSessionExpiry(session: Session): number | null {
  return tokenExpiresAt(session.token);
}

export async function authHeaders(): Promise<HeadersInit> {
  const session = await getStoredSession();
  return session ? { Authorization: `Bearer ${session.token}` } : {};
}

export const DEFAULT_REQUEST_TIMEOUT_MS = 30_000;

export class RequestTimeoutError extends Error {
  constructor(seconds: number) {
    super(`The server did not respond within ${seconds} seconds. It may be starting up or temporarily unavailable — please try again in a moment.`);
    this.name = 'RequestTimeoutError';
  }
}

export async function request<T>(path: string, options: RequestInit & { timeoutMs?: number } = {}): Promise<T> {
  const { timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS, ...fetchOptions } = options;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  let response: Response;
  try {
    const headers = new Headers(fetchOptions.headers ?? {});
    if (!(fetchOptions.body instanceof FormData) && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }
    response = await fetch(`${API_URL}${path}`, {
      ...fetchOptions,
      headers,
      signal: controller.signal,
    });
  } catch {
    window.clearTimeout(timer);
    if (controller.signal.aborted) throw new RequestTimeoutError(Math.round(timeoutMs / 1000));
    throw new Error(`Cannot reach the API at ${API_URL}. Make sure it is running, allows this frontend through CORS, and is reachable from this device. Configure its address with VITE_API_URL in the frontend .env file, then restart Vite.`);
  }
  window.clearTimeout(timer);
  const body = await response.json().catch(() => ({}));
  if (response.status === 401 && new Headers(fetchOptions.headers).has('Authorization')) {
    await signOut();
    window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
  }
  if (!response.ok) throw new Error(body.message ?? 'Something went wrong. Please try again.');
  return body as T;
}

export async function storeSession(session: Session): Promise<void> {
  await safeStorageSet(SESSION_KEY, JSON.stringify(session));
}
