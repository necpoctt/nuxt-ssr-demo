import { articles } from '../../data/articles';

// GET /api/articles：列表只回傳摘要，不帶內文
export default defineEventHandler(() =>
  articles.map(({ slug, title, summary, date, tags }) => ({ slug, title, summary, date, tags })),
);
