import { MetadataRoute } from 'next';
import { nearbyPlaces } from '@/content/nearby';
import { routing } from '@/i18n/routing';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://sunnybeachamusementpark.com';
  
  const entries: MetadataRoute.Sitemap = [];

  const pages = [
    '',
    '/privacy-policy',
    '/terms-of-service',
    '/cookie-settings',
    '/nearby',
    '/sources',
    ...nearbyPlaces.map(({ slug }) => `/nearby/${slug}`)
  ];

  for (const locale of routing.locales) {
    const isDefault = locale === routing.defaultLocale;
    for (const page of pages) {
      let lastModified = '2026-08-31';
      if (page === '') {
        lastModified = '2026-12-17';
      } else if (page === '/sources' || page.startsWith('/nearby')) {
        lastModified = '2026-11-23';
      }
      entries.push({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: new Date(lastModified),
        changeFrequency: page === '' ? 'weekly' : 'monthly',
        priority: page === '' ? (isDefault ? 1 : 0.8) : 0.5,
        alternates: {
          languages: {
            bg: `${baseUrl}/bg${page}`,
            en: `${baseUrl}/en${page}`,
            zh: `${baseUrl}/zh${page}`,
            he: `${baseUrl}/he${page}`,
            ro: `${baseUrl}/ro${page}`,
            'x-default': `${baseUrl}/bg${page}`,
          },
        },
      });
    }
  }

  return entries;
}
