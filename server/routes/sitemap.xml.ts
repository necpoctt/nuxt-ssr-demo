import { articles } from '../data/articles';

// GET /sitemap.xml：文章增加時自動更新
export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public;
  const paths = ['/', '/articles', '/lab', '/about', ...articles.map((a) => `/articles/${a.slug}`)];
  const urls = paths.map((p) => `  <url><loc>${siteUrl}${p === '/' ? '/' : p}</loc></url>`).join('\n');

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
});
