import { request, storeSession } from './client';
import type { Session } from './types';

// Free-tier hosting can take up to a minute to wake from sleep, so sign-in waits longer than other calls.
const AUTH_TIMEOUT_MS = 75_000;

export async function signIn(email: string, password: string): Promise<Session> {
  const session = await request<Session>('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }), timeoutMs: AUTH_TIMEOUT_MS });
  await storeSession(session);
  return session;
}

export async function signUp(name: string, email: string, password: string): Promise<Session> {
  const session = await request<Session>('/api/auth/signup', { method: 'POST', body: JSON.stringify({ name, email, password }), timeoutMs: AUTH_TIMEOUT_MS });
  await storeSession(session);
  return session;
}
