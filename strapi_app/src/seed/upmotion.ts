import fs from 'node:fs/promises';
import path from 'node:path';
import type { Core } from '@strapi/strapi';
import { uploadRemoteImage } from './media';

type LocalizedPair = { pt: Record<string, unknown>; en: Record<string, unknown> };
type ItemRecord = Record<string, unknown> & {
  slug?: string;
  featuredOnHome?: boolean;
  imageUrl?: string | null;
  coverImageUrl?: string | null;
  fundingBannerUrl?: string | null;
};

type UpMotionDataset = {
  homepage: LocalizedPair;
  about: LocalizedPair;
  siteSettings: LocalizedPair;
  services: ItemRecord[];
  projects: ItemRecord[];
  careers: ItemRecord[];
  posts: ItemRecord[];
  pages: ItemRecord[];
  assets: Record<string, string | undefined>;
};

async function loadDataset(strapi: Core.Strapi): Promise<UpMotionDataset> {
  const candidates = [
    path.join(strapi.dirs.app.root, 'src', 'seed', 'upmotion-data.json'),
    path.join(__dirname, 'upmotion-data.json'),
  ];
  for (const filePath of candidates) {
    try {
      return JSON.parse(await fs.readFile(filePath, 'utf-8')) as UpMotionDataset;
    } catch {
      // try next path
    }
  }
  throw new Error('upmotion-data.json not found');
}

async function seedSingle(
  strapi: Core.Strapi,
  uid: string,
  pair: LocalizedPair,
  resolveMedia?: () => Promise<Record<string, number | undefined>>,
) {
  const docs = strapi.documents(uid as any);
  const existingPt = await docs.findFirst({ locale: 'pt' });
  let documentId = existingPt?.documentId;

  if (!existingPt) {
    const rawMedia = resolveMedia ? await resolveMedia() : {};
    const media = Object.fromEntries(Object.entries(rawMedia).filter(([, v]) => Boolean(v)));
    const createdPt = await docs.create({
      locale: 'pt',
      data: { ...pair.pt, ...media } as any,
      status: 'published',
    });
    documentId = createdPt.documentId;
    strapi.log.info(`[upmotion-seed] Created ${uid} (pt)`);

    const existingEn = await docs.findFirst({ locale: 'en' });
    if (!existingEn && documentId) {
      await docs.update({
        documentId,
        locale: 'en',
        data: { ...pair.en, ...media } as any,
        status: 'published',
      });
      strapi.log.info(`[upmotion-seed] Created ${uid} (en)`);
    }
    return;
  }

  const existingEn = await docs.findFirst({ locale: 'en' });
  if (!existingEn && documentId) {
    await docs.update({ documentId, locale: 'en', data: pair.en as any, status: 'published' });
    strapi.log.info(`[upmotion-seed] Created ${uid} (en)`);
  }
}

async function seedCollection(
  strapi: Core.Strapi,
  uid: string,
  items: ItemRecord[],
  transform?: (item: ItemRecord) => Promise<Record<string, unknown>>,
) {
  const docs = strapi.documents(uid as any);
  if ((await docs.count({ locale: 'pt' })) > 0) return;

  for (const item of items) {
    const payload = transform ? await transform(item) : item;
    await docs.create({ locale: 'pt', data: payload as any, status: 'published' });
  }
  strapi.log.info(`[upmotion-seed] Seeded ${items.length} entries in ${uid}`);
}

export async function seedUpMotionContent(strapi: Core.Strapi) {
  try {
    const data = await loadDataset(strapi);

    await seedSingle(strapi, 'api::upmotion-site-setting.upmotion-site-setting', data.siteSettings, async () => ({
      logo: await uploadRemoteImage(strapi, data.assets.logo, 'logo'),
      fundingLogosBanner: await uploadRemoteImage(strapi, data.assets.fundingLogosBanner, 'funding-banner'),
    }));

    // Ensure official 2025 logo (VERSOES-LOGO_UPM.png) is linked if still using legacy logo
    const siteSettingDocs = strapi.documents('api::upmotion-site-setting.upmotion-site-setting' as any);
    const currentSettings = await siteSettingDocs.findFirst({
      locale: 'pt',
      populate: ['logo'],
    });
    if (
      currentSettings &&
      data.assets.logo &&
      (!currentSettings.logo || String(currentSettings.logo.name || '').includes('Logos_Upmotion_Size'))
    ) {
      const newLogoId = await uploadRemoteImage(strapi, data.assets.logo, 'logo-v2');
      if (newLogoId) {
        await siteSettingDocs.update({
          documentId: currentSettings.documentId,
          locale: 'pt',
          data: { logo: newLogoId } as any,
          status: 'published',
        });
        await siteSettingDocs.update({
          documentId: currentSettings.documentId,
          locale: 'en',
          data: { logo: newLogoId } as any,
          status: 'published',
        });
        strapi.log.info('[upmotion-seed] Updated site-setting logo to official VERSOES-LOGO_UPM.png');
      }
    }

    await seedSingle(strapi, 'api::upmotion-homepage.upmotion-homepage', data.homepage, async () => ({
      heroImage: await uploadRemoteImage(strapi, data.assets.heroImage, 'hero'),
      digitalTransformationImage: await uploadRemoteImage(
        strapi,
        data.assets.digitalTransformationImage,
        'digital-transformation',
      ),
    }));

    await seedSingle(strapi, 'api::upmotion-about.upmotion-about', data.about, async () => ({
      heroImage: await uploadRemoteImage(strapi, data.assets.aboutHeroImage, 'about-hero'),
      secondaryImage: await uploadRemoteImage(strapi, data.assets.aboutSecondaryImage, 'about-secondary'),
    }));

    await seedCollection(strapi, 'api::upmotion-service.upmotion-service', data.services, async (item) => {
      const { imageUrl, ...rest } = item;
      const image = await uploadRemoteImage(strapi, imageUrl, `service-${rest.slug}`);
      return { ...rest, ...(image ? { image } : {}) };
    });

    await seedCollection(strapi, 'api::upmotion-project.upmotion-project', data.projects, async (item) => {
      const { coverImageUrl, fundingBannerUrl, ...rest } = item;
      const [coverImage, fundingBanner] = await Promise.all([
        uploadRemoteImage(strapi, coverImageUrl, `project-${rest.slug}`),
        uploadRemoteImage(strapi, fundingBannerUrl, `project-${rest.slug}-funding`),
      ]);
      return {
        ...rest,
        ...(coverImage ? { coverImage } : {}),
        ...(fundingBanner ? { fundingBanner } : {}),
      };
    });

    await seedCollection(strapi, 'api::upmotion-career.upmotion-career', data.careers);

    await seedCollection(strapi, 'api::upmotion-post.upmotion-post', data.posts, async (item) => {
      const { coverImageUrl, ...rest } = item;
      const coverImage = rest.featuredOnHome
        ? await uploadRemoteImage(strapi, coverImageUrl, `post-${rest.slug}`)
        : undefined;
      return { ...rest, ...(coverImage ? { coverImage } : {}) };
    });

    await seedCollection(strapi, 'api::upmotion-page.upmotion-page', data.pages);
  } catch (error) {
    strapi.log.error(`[upmotion-seed] Failed to seed Up Motion content: ${(error as Error).message}`);
  }
}
