import type { Core } from '@strapi/strapi';

const PUBLIC_READ_ACTIONS = [
  'api::article.article.find',
  'api::article.article.findOne',
  'api::note.note.find',
  'api::note.note.findOne',
  'api::topic.topic.find',
  'api::topic.topic.findOne',
  'api::series.series.find',
  'api::series.series.findOne',
  'api::site-setting.site-setting.find',
];

async function ensurePublicReadPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });

  if (!publicRole) {
    strapi.log.warn('[permissions] Public role not found; skipping public read permission bootstrap.');
    return;
  }

  for (const action of PUBLIC_READ_ACTIONS) {
    const existing = await strapi.db.query('plugin::users-permissions.permission').findOne({
      where: { action, role: publicRole.id },
    });

    if (!existing) {
      await strapi.db.query('plugin::users-permissions.permission').create({
        data: { action, role: publicRole.id },
      });
      strapi.log.info(`[permissions] Granted public read permission: ${action}`);
    }
  }
}

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    if (process.env.NODE_ENV === 'production') {
      if (!process.env.STRAPI_URL) {
        strapi.log.error('[bootstrap] CRITICAL: STRAPI_URL environment variable is not set. Cannot run in production.');
        throw new Error('Missing STRAPI_URL for Charizard deployment.');
      }
      if (!process.env.SITE_URL) {
        strapi.log.error('[bootstrap] CRITICAL: SITE_URL environment variable is not set. Cannot run in production.');
        throw new Error('Missing SITE_URL for Charizard deployment.');
      }
    }
    await ensurePublicReadPermissions(strapi);
  },
};
