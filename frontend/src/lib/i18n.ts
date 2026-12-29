export const SUPPORTED_LOCALES = ['pt', 'en'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export function getLocaleFromUrl(url: URL): Locale {
  const lang = url.searchParams.get('lang');
  return lang === 'en' ? 'en' : 'pt';
}

export function withLocale(path: string, locale: Locale): string {
  const url = new URL(path, 'https://gonksys.local');

  if (locale === 'en') {
    url.searchParams.set('lang', 'en');
  } else {
    url.searchParams.delete('lang');
  }

  const search = url.searchParams.toString();
  return `${url.pathname}${search ? `?${search}` : ''}${url.hash}`;
}

export function switchLocaleInUrl(url: URL, locale: Locale): string {
  const next = new URL(url.toString());

  if (locale === 'en') {
    next.searchParams.set('lang', 'en');
  } else {
    next.searchParams.delete('lang');
  }

  const search = next.searchParams.toString();
  return `${next.pathname}${search ? `?${search}` : ''}${next.hash}`;
}
