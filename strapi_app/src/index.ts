import type { Core } from '@strapi/strapi';
import { seedUpMotionContent } from './seed/upmotion';

const publicActions = [
  // GONKSYS
  'api::article.article.find',
  'api::article.article.findOne',
  'api::solution.solution.find',
  'api::solution.solution.findOne',
  'api::service.service.find',
  'api::service.service.findOne',
  'api::lead.lead.create',
  'api::career.career.find',
  'api::career.career.findOne',
  'api::homepage.homepage.find',
  'api::partner.partner.find',
  'api::partner.partner.findOne',

  // Up Motion (upmotion.pt)
  'api::upmotion-homepage.upmotion-homepage.find',
  'api::upmotion-about.upmotion-about.find',
  'api::upmotion-site-setting.upmotion-site-setting.find',
  'api::upmotion-service.upmotion-service.find',
  'api::upmotion-service.upmotion-service.findOne',
  'api::upmotion-project.upmotion-project.find',
  'api::upmotion-project.upmotion-project.findOne',
  'api::upmotion-post.upmotion-post.find',
  'api::upmotion-post.upmotion-post.findOne',
  'api::upmotion-career.upmotion-career.find',
  'api::upmotion-career.upmotion-career.findOne',
  'api::upmotion-page.upmotion-page.find',
  'api::upmotion-page.upmotion-page.findOne',
  'api::upmotion-contact.upmotion-contact.create',
];

const requiredLocales = [
  { code: 'pt', name: 'Português' },
  { code: 'en', name: 'English' },
] as const;

async function ensurePublicPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!publicRole) {
    return;
  }

  for (const action of publicActions) {
    const exists = await strapi.db.query('plugin::users-permissions.permission').findOne({
      where: {
        role: publicRole.id,
        action
      }
    });

    if (!exists) {
      await strapi.db.query('plugin::users-permissions.permission').create({
        data: {
          action,
          role: publicRole.id
        }
      });
    }
  }
}

async function ensureSupportedLocales(strapi: Core.Strapi) {
  const localeQuery = strapi.db.query('plugin::i18n.locale');

  for (const locale of requiredLocales) {
    const existing = await localeQuery.findOne({
      where: { code: locale.code },
    });

    if (!existing) {
      await localeQuery.create({
        data: {
          ...locale,
        },
      });
    }
  }
}

export default {
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await ensureSupportedLocales(strapi);
    await ensurePublicPermissions(strapi);
    await seedUpMotionContent(strapi);
  }
};
