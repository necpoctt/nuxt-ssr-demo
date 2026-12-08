// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  css: ['~/assets/main.css'],

  runtimeConfig: {
    public: {
      // 部署到 Vercel 後，若網址不同，改這一行即可
      siteUrl: 'https://nuxt-ssr-necpoctt.vercel.app',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'zh-Hant-TW' },
      meta: [
        { name: 'author', content: '廖哲皓 Howard Liao' },
        { name: 'google-site-verification', content: '0E98jY6O5tkovSJRyuQf4rmvoRGx3W8EUmng4wB_yiE' },
      ],
    },
  },

  // 從首頁開始跟著連結，把所有文章頁都預先產生
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml'],
    },
  },

  // 每種頁面用最適合的渲染方式
  routeRules: {
    '/': { prerender: true },
    '/articles': { prerender: true },
    '/articles/**': { prerender: true },
    '/about': { prerender: true },
    '/sitemap.xml': { prerender: true },
    // 實驗頁：每次請求都在伺服器產生
    '/lab': { ssr: true, prerender: false },
  },
});
