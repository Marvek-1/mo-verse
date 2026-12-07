// Configuration for navigation endpoints, public route flag, and external redirects
export const PUBLIC_ROUTES = ['/', '/docs/principles/*'] as const;

export const THE_GRID_REDIRECT_URL: string =
  (import.meta.env?.VITE_GRID_REDIRECT_URL as string) ||
  'https://grid.mostarsystems.com';

export const PUBLIC_CONTACT_EMAIL = 'info@mostarsystems.com';

export function isPublicRoute(pathname: string): boolean {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '') || '/';
  return PUBLIC_ROUTES.some((pattern) => {
    if (pattern === '/') return normalized === '/';
    if (pattern.endsWith('/*')) {
      const prefix = pattern.slice(0, -2);
      return normalized === prefix || normalized.startsWith(`${prefix}/`);
    }
    return normalized === pattern;
  });
}
