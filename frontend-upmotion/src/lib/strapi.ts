import type { StrapiMedia } from './types';

const DEFAULT_PUBLIC_URL = 'http://localhost:1337';

export const PUBLIC_STRAPI_URL = (
  import.meta.env.PUBLIC_STRAPI_URL || DEFAULT_PUBLIC_URL
).replace(/\/$/, '');

const SERVER_STRAPI_URL = (
  (typeof process !== 'undefined' && process.env?.STRAPI_INTERNAL_URL) ||
  PUBLIC_STRAPI_URL
).replace(/\/$/, '');

type StrapiItem<T> = { id?: number; attributes?: T } & T;
type StrapiSingleResponse<T> = { data: StrapiItem<T> | null };
type StrapiCollectionResponse<T> = { data: Array<StrapiItem<T>> };

function buildQuery(params: Record<string, string | number | boolean | undefined>) {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      sp.set(key, String(value));
    }
  });
  return sp.toString();
}

export async function fetchStrapi<T>(
  endpoint: string,
  params: Record<string, string | number | boolean | undefined> = {},
): Promise<T> {
  const query = buildQuery(params);
  const url = `${SERVER_STRAPI_URL}${endpoint}${query ? `?${query}` : ''}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Strapi request failed: ${response.status} ${response.statusText} (${url})`);
  }
  return (await response.json()) as T;
}

function normalizeItem<T extends object>(item: StrapiItem<T>) {
  if ('attributes' in item && item.attributes) {
    return { ...(item.attributes as object), id: item.id } as T & { id?: number };
  }
  return item as T & { id?: number };
}

export function normalizeSingle<T extends object>(payload: StrapiSingleResponse<T> | null | undefined) {
  return payload?.data ? normalizeItem<T>(payload.data) : null;
}

export function normalizeCollection<T extends object>(
  payload: StrapiCollectionResponse<T> | null | undefined,
) {
  return (payload?.data || []).map((item) => normalizeItem<T>(item));
}

export function resolveMediaUrl(path?: string | null) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${PUBLIC_STRAPI_URL}${path}`;
}

export function resolveMediaAssetUrl(
  media?: StrapiMedia | null,
  preferredFormats: string[] = ['large', 'medium', 'small', 'thumbnail'],
) {
  if (!media) return '';
  const formats = media.formats || {};
  for (const name of preferredFormats) {
    const f = formats[name];
    if (f?.url) return resolveMediaUrl(f.url);
  }
  return resolveMediaUrl(media.url);
}

function escapeHtml(text: string) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatInline(text: string) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
}

export function markdownToHtml(markdown?: string | null): string {
  if (!markdown) return '';
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      out.push('</ul>');
      inList = false;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      closeList();
      continue;
    }
    if (line.startsWith('#### ')) {
      closeList();
      out.push(`<h4>${formatInline(line.slice(5))}</h4>`);
    } else if (line.startsWith('### ')) {
      closeList();
      out.push(`<h3>${formatInline(line.slice(4))}</h3>`);
    } else if (line.startsWith('## ')) {
      closeList();
      out.push(`<h2>${formatInline(line.slice(3))}</h2>`);
    } else if (line.startsWith('# ')) {
      closeList();
      out.push(`<h2>${formatInline(line.slice(2))}</h2>`);
    } else if (/^[-*•]\s+/.test(line)) {
      if (!inList) {
        out.push('<ul>');
        inList = true;
      }
      out.push(`<li>${formatInline(line.replace(/^[-*•]\s+/, ''))}</li>`);
    } else {
      closeList();
      out.push(`<p>${formatInline(line)}</p>`);
    }
  }
  closeList();
  return out.join('\n');
}

export function formatDatePt(dateStr?: string | null) {
  if (!dateStr) return '';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat('pt-PT', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}
