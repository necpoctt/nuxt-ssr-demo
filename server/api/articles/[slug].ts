import { articles } from '../../data/articles';

// GET /api/articles/:slug
export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug');
  const index = articles.findIndex((a) => a.slug === slug);
  if (index === -1) {
    throw createError({ statusCode: 404, statusMessage: '找不到文章' });
  }
  const prev = articles[index - 1];
  const next = articles[index + 1];
  return {
    article: articles[index],
    prev: prev ? { slug: prev.slug, title: prev.title } : null,
    next: next ? { slug: next.slug, title: next.title } : null,
  };
});
