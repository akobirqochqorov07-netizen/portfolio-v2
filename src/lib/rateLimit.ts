import type { NextRequest } from 'next/server';

interface RateEntry {
  count: number;
  resetAt: number;
}

const MAX_MAP_SIZE = 5_000;

/**
 * Bounded in-memory rate limiter per namespace + IP.
 * Automatically evicts expired entries so memory usage stays capped.
 */
export function createRateLimiter(maxRequests = 5, windowMs = 60_000) {
  const store = new Map<string, RateEntry>();

  function prune(now: number) {
    if (store.size < MAX_MAP_SIZE) return;
    for (const [key, entry] of store) {
      if (now > entry.resetAt) store.delete(key);
    }
    // If still at capacity under flood, drop oldest entries
    if (store.size >= MAX_MAP_SIZE) {
      const toDelete = Math.ceil(MAX_MAP_SIZE * 0.2);
      let i = 0;
      for (const key of store.keys()) {
        store.delete(key);
        if (++i >= toDelete) break;
      }
    }
  }

  return function isRateLimited(ip: string): boolean {
    const now = Date.now();
    prune(now);

    const entry = store.get(ip);
    if (!entry || now > entry.resetAt) {
      store.set(ip, { count: 1, resetAt: now + windowMs });
      return false;
    }
    if (entry.count >= maxRequests) return true;
    entry.count++;
    return false;
  };
}

/**
 * Extracts client IP safely, preferring platform-set headers (Vercel x-real-ip / x-vercel-forwarded-for).
 */
export function getClientIp(req: NextRequest): string {
  const vercelIp = req.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim();
  if (vercelIp) return vercelIp.slice(0, 64);

  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp.slice(0, 64);

  const forwarded = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (forwarded) return forwarded.slice(0, 64);

  return 'unknown';
}

/** Safely coerces an unknown JSON value to a trimmed, length-bounded string. */
export function asCleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

/** Validates and bounds page URL strings sent by client forms. */
export function sanitizePageUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim().slice(0, 300);
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return trimmed;
    }
  } catch {
    // invalid URL
  }
  return '';
}
