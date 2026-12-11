import { site } from '@/lib/site';

export default function sitemap() {
  return ['', '/work', '/film', '/hartless', '/music', '/rentals', '/commercial', '/studio', '/contact'].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path === '' ? 1 : 0.7,
  }));
}
