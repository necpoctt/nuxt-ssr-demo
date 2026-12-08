export interface Section {
  heading: string;
  paragraphs: string[];
  code?: string;
}

export interface Article {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  sections: Section[];
}

export const articles: Article[] = [
  {
    slug: 'file-based-routing',
    title: '檔案即路由與自動匯入：Nuxt 的慣例',
    summary: 'pages 資料夾決定網址，components 和 composables 自動匯入。慣例省下很多設定，但團隊要先約好命名。',
    date: '2026-12-08',
    tags: ['路由', '自動匯入'],
    sections: [
      {
        heading: 'pages 資料夾就是網址',
        paragraphs: [
          'Nuxt 會掃描 app/pages 資料夾產生路由，不用自己設定 vue-router。動態參數用中括號，例如 [slug].vue。',
          '這個網站的文章內頁就是 app/pages/articles/[slug].vue，網址裡的 slug 用 useRoute() 讀取。',
        ],
        code: `app/
  app.vue
  pages/
    index.vue            // /
    articles/
      index.vue          // /articles
      [slug].vue         // /articles/file-based-routing
    lab.vue              // /lab
    about.vue            // /about`,
      },
      {
        heading: '自動匯入很方便，也容易迷路',
        paragraphs: [
          'app/components 裡的元件、app/composables 裡的函式、Vue 的 ref、computed，都不用寫 import 就能用。',
          '缺點是看程式時不容易知道某個函式從哪裡來。我會請團隊遵守兩個規則：composable 一律 use 開頭，元件名稱用資料夾當前綴，例如 ArticleCard、ArticleTags。',
        ],
      },
      {
        heading: 'Nuxt 4 的 app 資料夾',
        paragraphs: [
          'Nuxt 4 把前端程式放進 app 資料夾，伺服器程式留在 server 資料夾。這個範例使用 Nuxt 4，這篇提到的寫法在 Nuxt 3 也一樣，只是 Nuxt 3 預設沒有 app 這一層。',
        ],
      },
    ],
  },
  {
    slug: 'route-rules',
    title: 'routeRules：同一個專案，不同頁面用不同渲染方式',
    summary: '在 nuxt.config.ts 用 routeRules 設定每個路由要預先產生、伺服器渲染、快取或只在瀏覽器渲染。',
    date: '2026-12-08',
    tags: ['SSR', 'SSG', 'routeRules'],
    sections: [
      {
        heading: 'Nuxt 預設是 SSR',
        paragraphs: [
          '每次請求在伺服器產生 HTML，送到瀏覽器後再「水合」成可互動的 Vue 應用。搜尋引擎拿到的是有完整內容的 HTML。',
        ],
      },
      {
        heading: '依路由調整',
        paragraphs: [
          '這個網站的首頁、文章列表和文章內頁在建置時預先產生（prerender），「渲染實驗」頁則每次請求都在伺服器產生，所以每次重新整理時間都會變。',
        ],
        code: `export default defineNuxtConfig({
  routeRules: {
    '/': { prerender: true },
    '/articles/**': { prerender: true },
    '/lab': { ssr: true, prerender: false },
    // 其他常見設定：
    // '/blog/**': { swr: 3600 },   快取一小時，背景更新
    // '/admin/**': { ssr: false }, 只在瀏覽器渲染
  },
});`,
      },
      {
        heading: '我的選擇方式',
        paragraphs: [
          '內容不常變的頁面預先產生，速度最快也最省主機資源；跟使用者有關的頁面用 SSR；後台這種不需要 SEO 的頁面關掉 SSR，減少伺服器負擔。',
        ],
      },
    ],
  },
  {
    slug: 'use-fetch',
    title: 'useFetch：伺服器抓一次，瀏覽器不再重抓',
    summary: 'SSR 專案最常見的坑是資料抓兩次。useFetch 和 useAsyncData 會把伺服器抓到的資料帶到瀏覽器。',
    date: '2026-12-08',
    tags: ['useFetch', '資料'],
    sections: [
      {
        heading: '為什麼會抓兩次',
        paragraphs: [
          '如果在 onMounted 或 setup 裡直接用 $fetch，伺服器渲染時抓一次，瀏覽器水合時又抓一次。畫面可能閃一下，API 也多了一倍的請求。',
        ],
      },
      {
        heading: '用 useFetch',
        paragraphs: [
          'useFetch 在伺服器執行時會把結果放進頁面的 payload，瀏覽器水合時直接讀 payload，不會再發請求。這個網站的文章列表和內頁都是這樣拿資料的。',
        ],
        code: `<script setup lang="ts">
const route = useRoute();
const { data: article, error } = await useFetch(
  \`/api/articles/\${route.params.slug}\`
);
</script>`,
      },
      {
        heading: '什麼時候用 $fetch',
        paragraphs: [
          '使用者按按鈕才發的請求（送出表單、載入更多）直接用 $fetch 就好。useFetch 是給「頁面一打開就要有的資料」用的。',
        ],
      },
    ],
  },
  {
    slug: 'seo-meta',
    title: 'useSeoMeta：每一頁的標題與描述',
    summary: '用 useSeoMeta 設定 title、description 與 Open Graph，titleTemplate 讓每頁標題自動接上網站名稱。',
    date: '2026-12-08',
    tags: ['SEO', 'useSeoMeta'],
    sections: [
      {
        heading: '有型別提示的 meta 設定',
        paragraphs: [
          'useSeoMeta 的每個欄位都有型別，打錯欄位名稱編輯器會提示，比手寫 meta 標籤可靠。',
        ],
        code: `useSeoMeta({
  title: article.value.title,
  description: article.value.summary,
  ogTitle: article.value.title,
  ogDescription: article.value.summary,
  ogType: 'article',
});`,
      },
      {
        heading: 'titleTemplate',
        paragraphs: [
          '在 app.vue 用 useHead 設定 titleTemplate，各頁只要給自己的標題。這個網站每頁標題後面都會接上作者名字，就是這樣做的。',
        ],
        code: `useHead({
  titleTemplate: (title) =>
    title ? \`\${title}｜廖哲皓 Howard Liao\` : 'Nuxt SSR 範例｜廖哲皓 Howard Liao',
});`,
      },
      {
        heading: '找不到的頁面要回 404',
        paragraphs: [
          '文章不存在時，用 createError 丟出 404。Nuxt 會顯示 error.vue，狀態碼也會是 404，搜尋引擎就不會把錯誤頁當成正常內容收錄。',
        ],
      },
    ],
  },
  {
    slug: 'server-routes',
    title: 'server 資料夾：同一個專案裡的 API',
    summary: 'server/api 底下的檔案會變成 API 路由，適合放 BFF、代理第三方 API 或產生 sitemap。',
    date: '2026-12-08',
    tags: ['Nitro', 'API'],
    sections: [
      {
        heading: '一個檔案一個 API',
        paragraphs: [
          'server/api/articles/index.ts 對應 /api/articles，server/api/articles/[slug].ts 對應 /api/articles/:slug。這個網站的文章資料就是從這兩支 API 拿的。',
        ],
        code: `// server/api/articles/[slug].ts
export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug');
  const article = articles.find((a) => a.slug === slug);
  if (!article) {
    throw createError({ statusCode: 404, statusMessage: '找不到文章' });
  }
  return article;
});`,
      },
      {
        heading: '用途',
        paragraphs: [
          '我最常拿來做 BFF：把好幾支後端 API 的資料整理成畫面需要的形狀，或是把需要金鑰的第三方 API 包在伺服器端，金鑰不會出現在瀏覽器。',
          '這個網站的 /sitemap.xml 也是用 server/routes 產生的，文章增加時不用手動更新。',
        ],
      },
    ],
  },
  {
    slug: 'shared-state',
    title: 'useState 與 SSR 的共用狀態',
    summary: 'SSR 時伺服器同時處理很多人的請求，模組層級的變數會被共用。跨元件的狀態要用 useState 或 Pinia。',
    date: '2026-12-08',
    tags: ['狀態管理', 'SSR'],
    sections: [
      {
        heading: '模組變數在伺服器上是共用的',
        paragraphs: [
          '在 SPA 裡，把 ref 寫在檔案最外層當共用狀態很常見。但在 SSR 時，伺服器只載入一次這個模組，所有使用者的請求會拿到同一個 ref，A 使用者的資料可能出現在 B 使用者的畫面上。',
        ],
        code: `// ❌ 不要這樣寫：伺服器上所有請求共用
const count = ref(0);
export const useCounter = () => count;

// ✅ 用 useState：每個請求各自一份，並且會帶到瀏覽器
export const useCounter = () => useState('count', () => 0);`,
      },
      {
        heading: 'useState 會跟著 payload 傳到瀏覽器',
        paragraphs: [
          '伺服器上設定的值會序列化到頁面裡，瀏覽器水合時接著用，不會變回初始值。所以 useState 的值要能被 JSON 序列化，不能放函式或 class 實例。',
        ],
      },
      {
        heading: '狀態多了就用 Pinia',
        paragraphs: [
          '幾個簡單的值用 useState 就夠了。狀態之間有關聯、需要 actions 和開發者工具時，再加 Pinia，Nuxt 也有官方模組。',
        ],
      },
    ],
  },
];
