import { site } from '@/lib/site';

export default function sitemap() {
  return ['', '/film', '/hartless', '/music', '/rentals', '/commercial', '/contact'].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path === '' ? 1 : 0.7,
  }));
}
