export const SUPPORTED_LOCALES = ['pt', 'en'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export function slugify(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getLocaleFromUrl(url: URL): Locale {
  if (url.pathname === '/en' || url.pathname.startsWith('/en/')) {
    return 'en';
  }

  const lang = url.searchParams.get('lang');
  return lang === 'en' ? 'en' : 'pt';
}

function localizePathname(pathname: string, locale: Locale): string {
  if (locale === 'en') {
    if (pathname === '/noticias') {
      return '/en/news';
    }

    if (pathname === '/recursos') {
      return '/en/resources';
    }

    if (pathname.startsWith('/servicos/')) {
      return `/en/services/${pathname.slice('/servicos/'.length)}`;
    }

    if (pathname === '/carreiras') {
      return '/en/careers';
    }

    if (pathname.startsWith('/carreiras/')) {
      return `/en/careers/${pathname.slice('/carreiras/'.length)}`;
    }

    return pathname === '/' ? '/en' : pathname.startsWith('/en/') || pathname === '/en' ? pathname : `/en${pathname}`;
  }

  if (pathname === '/en/careers') {
    return '/carreiras';
  }

  if (pathname.startsWith('/en/careers/')) {
    return `/carreiras/${pathname.slice('/en/careers/'.length)}`;
  }

  if (pathname === '/en/news') {
    return '/noticias';
  }

  if (pathname === '/en/resources') {
    return '/recursos';
  }

  if (pathname.startsWith('/en/services/')) {
    return `/servicos/${pathname.slice('/en/services/'.length)}`;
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
