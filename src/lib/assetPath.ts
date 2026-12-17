const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function assetPath(p: string): string {
  if (!p || p.startsWith('http') || p.startsWith('data:')) return p;
  if (BASE && p.startsWith(BASE)) return p;
  return `${BASE}${p.startsWith('/') ? p : `/${p}`}`;
}
