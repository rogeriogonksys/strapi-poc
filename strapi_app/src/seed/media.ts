import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { Core } from '@strapi/strapi';

type UploadFileRecord = { id: number; name: string };

function guessMimeType(url: string, contentType?: string | null): string | null {
  const header = contentType?.split(';')[0]?.trim().toLowerCase();
  if (header && header.startsWith('image/') && header !== 'image/svg+xml') {
    return header;
  }
  const lower = url.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.gif')) return 'image/gif';
  return null;
}

export async function uploadRemoteImage(
  strapi: Core.Strapi,
  url: string | null | undefined,
  prefix: string,
): Promise<number | undefined> {
  if (!url) return undefined;

  try {
    const parsed = new URL(url);
    const rawBase = path.basename(parsed.pathname) || 'image.png';
    const fileName = `upmotion-${prefix}-${rawBase.replace(/[^a-zA-Z0-9._-]/g, '-')}`;

    const existing = (await strapi.db.query('plugin::upload.file').findOne({
      where: { name: fileName },
    })) as UploadFileRecord | null;

    if (existing?.id) return existing.id;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    let response: Response;
    try {
      response = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 Strapi-Seed' },
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }

    if (!response.ok) return undefined;
    const mimeType = guessMimeType(url, response.headers.get('content-type'));
    if (!mimeType) return undefined;

    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.length === 0) return undefined;

    const tmpPath = path.join(os.tmpdir(), `${Date.now()}-${fileName}`);
    await fs.writeFile(tmpPath, buffer);

    try {
      const uploadService = strapi.plugin('upload').service('upload');
      const uploaded = await uploadService.upload({
        data: {
          fileInfo: {
            name: fileName,
            alternativeText: `Up Motion - ${prefix}`,
            caption: `Up Motion - ${prefix}`,
          },
        },
        files: {
          filepath: tmpPath,
          originalFilename: fileName,
          mimetype: mimeType,
          size: buffer.length,
        },
      });
      const first = Array.isArray(uploaded) ? uploaded[0] : uploaded;
      return first?.id;
    } finally {
      await fs.unlink(tmpPath).catch(() => {});
    }
  } catch (err) {
    strapi.log.warn(`[upmotion-seed] Skipping image ${url}: ${(err as Error).message}`);
    return undefined;
  }
}
