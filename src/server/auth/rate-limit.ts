/**
 * In-memory login throttle: max 5 failed attempts per key per 15 minutes.
 * Per-process only — fine for the single-container deployment; move to the DB
 * or Redis if the app is ever scaled to multiple instances.
 */
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 5;

declare global {
  var __adminLoginFailures: Map<string, { count: number; resetAt: number }> | undefined;
}
const failures = (globalThis.__adminLoginFailures ??= new Map());

export function isLoginBlocked(key: string): boolean {
  const entry = failures.get(key);
  if (!entry) return false;
  if (entry.resetAt < Date.now()) {
    failures.delete(key);
    return false;
  }
  return entry.count >= MAX_FAILURES;
}

export function recordLoginFailure(key: string): void {
  const now = Date.now();
  const entry = failures.get(key);
  if (!entry || entry.resetAt < now) failures.set(key, { count: 1, resetAt: now + WINDOW_MS });
  else entry.count += 1;
}

export function clearLoginFailures(key: string): void {
  failures.delete(key);
}
