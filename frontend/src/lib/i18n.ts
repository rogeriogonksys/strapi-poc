export const SUPPORTED_LOCALES = ['pt', 'en'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export function getLocaleFromUrl(url: URL): Locale {
  if (url.pathname === '/en' || url.pathname.startsWith('/en/')) {
    return 'en';
  }

  const lang = url.searchParams.get('lang');
  return lang === 'en' ? 'en' : 'pt';
}

function localizePathname(pathname: string, locale: Locale): string {
  if (locale === 'en') {
    return pathname === '/' ? '/en' : pathname.startsWith('/en/') || pathname === '/en' ? pathname : `/en${pathname}`;
  }

  if (pathname === '/en') {
    return '/';
  }

  return pathname.startsWith('/en/') ? pathname.slice(3) : pathname;
}

export function withLocale(path: string, locale: Locale): string {
  const url = new URL(path, 'https://gonksys.local');
  url.pathname = localizePathname(url.pathname, locale);
  url.searchParams.delete('lang');

  const search = url.searchParams.toString();
  return `${url.pathname}${search ? `?${search}` : ''}${url.hash}`;
}

export function switchLocaleInUrl(url: URL, locale: Locale): string {
  const next = new URL(url.toString());
  next.pathname = localizePathname(next.pathname, locale);
  next.searchParams.delete('lang');

  const search = next.searchParams.toString();
  return `${next.pathname}${search ? `?${search}` : ''}${next.hash}`;
}
