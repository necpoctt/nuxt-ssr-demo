# Nuxt SSR 範例｜廖哲皓 Howard Liao

廖哲皓（Howard Liao）用 Nuxt 4 做的小網站。網站本身就是範例：文章資料從同一個專案的 server API 取得，每頁用不同的渲染方式，標題和描述都由 useSeoMeta 設定。

線上展示：https://nuxt-ssr-necpoctt.vercel.app/

## 示範內容

- `app/pages` 的檔案路由與動態路由 `[slug].vue`
- `server/api` 寫 API，頁面用 `useFetch` 取資料，伺服器抓過的資料瀏覽器不會重抓
- `routeRules`：首頁與文章在建置時預先產生，「渲染實驗」頁每次請求在伺服器產生
- `useState` 把伺服器的值帶到瀏覽器
- `useSeoMeta`、`titleTemplate`，以及用 `server/routes` 產生的 `sitemap.xml`
- 找不到文章時用 `createError` 回傳 404，顯示自訂的 `error.vue`

## 檔案結構

```
app/
  app.vue                    // 全站外框與 titleTemplate
  error.vue                  // 404 與錯誤頁
  components/ArticleCard.vue
  pages/
    index.vue                // /
    articles/
      index.vue              // /articles
      [slug].vue             // /articles/:slug
    lab.vue                  // /lab（每次請求 SSR）
    about.vue                // /about
server/
  api/articles/index.ts      // GET /api/articles
  api/articles/[slug].ts     // GET /api/articles/:slug
  routes/sitemap.xml.ts      // GET /sitemap.xml
  data/articles.ts           // 筆記資料
nuxt.config.ts               // routeRules 與網站網址
```

## 本機執行

```bash
npm install
npm run dev
```

## 技術

Nuxt 4（Nuxt 3 的寫法也適用）、Vue 3、TypeScript、Nitro，部署在 Vercel。

## 作者

廖哲皓 Howard Liao，台北的 Principal Engineer，寫前端 14 年以上。

- 個人網站：https://necpoctt.github.io/
- Medium：https://medium.com/@necpoctt
