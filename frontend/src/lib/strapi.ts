const DEFAULT_STRAPI_URL = 'http://localhost:1337';

export const STRAPI_URL =
  import.meta.env.PUBLIC_STRAPI_URL?.replace(/\/$/, '') || DEFAULT_STRAPI_URL;

type StrapiItem<T> = { id?: number; attributes?: T } & T;
type StrapiSingleResponse<T> = { data: StrapiItem<T> | null };
type StrapiCollectionResponse<T> = { data: Array<StrapiItem<T>> };

export class StrapiRequestError extends Error {
  status: number;
  statusText: string;
  url: string;

  constructor(status: number, statusText: string, url: string) {
    super(`Strapi request failed: ${status} ${statusText} (${url})`);
    this.name = 'StrapiRequestError';
    this.status = status;
    this.statusText = statusText;
    this.url = url;
  }
}

function buildQuery(params: Record<string, string | number | undefined>) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      searchParams.set(key, String(value));
    }
  });

  return searchParams.toString();
}

export function resolveMediaUrl(path?: string | null) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${STRAPI_URL}${path}`;
}

type StrapiMediaFormat = {
  url?: string | null;
};

type StrapiMedia = {
  url?: string | null;
  formats?: Record<string, StrapiMediaFormat | undefined> | null;
};

export function resolveMediaAssetUrl(
  media?: StrapiMedia | null,
  preferredFormats: string[] = ['medium', 'small', 'thumbnail'],
) {
  if (!media) return '';

  const formats = media.formats || {};
  for (const formatName of preferredFormats) {
    const format = formats[formatName];
    if (format?.url) {
      return resolveMediaUrl(format.url);
    }
  }

  return resolveMediaUrl(media.url);
}

export async function fetchStrapi<T>(
  endpoint: string,
  params: Record<string, string | number | undefined> = {},
) {
  const query = buildQuery(params);
  const url = `${STRAPI_URL}${endpoint}${query ? `?${query}` : ''}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new StrapiRequestError(response.status, response.statusText, url);
  }

  return (await response.json()) as T;
}

function normalizeItem<T extends object>(item: StrapiItem<T>) {
  if ('attributes' in item && item.attributes) {
    return { ...(item.attributes as object), id: item.id } as T & { id?: number };
  }
  return item as T & { id?: number };
}

export function normalizeSingle<T extends object>(payload: StrapiSingleResponse<T>) {
  return payload?.data ? normalizeItem<T>(payload.data) : null;
}

export function normalizeCollection<T extends object>(payload: StrapiCollectionResponse<T>) {
  return (payload?.data || []).map((item) => normalizeItem<T>(item));
}
