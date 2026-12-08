<script setup lang="ts">
useSeoMeta({
  description:
    '廖哲皓（Howard Liao）的 Nuxt SSR 範例：檔案路由、routeRules、useFetch、useSeoMeta 與 server API 的實作筆記。',
  ogTitle: 'Nuxt SSR 範例｜廖哲皓 Howard Liao',
  ogType: 'website',
});

const { data: articles } = await useFetch('/api/articles');
</script>

<template>
  <div>
    <h1>Nuxt SSR 範例</h1>
    <p class="lead">
      這是廖哲皓（Howard Liao）用 Nuxt 4 做的小網站。網站本身就是範例：文章資料從同一個專案的 server API
      取得，每頁用不同的渲染方式，標題和描述都由 useSeoMeta 設定。
    </p>

    <h2>這個網站示範了什麼</h2>
    <ul>
      <li>app/pages 的檔案路由與動態路由 [slug]</li>
      <li>server/api 寫 API，頁面用 useFetch 取資料，瀏覽器不會重抓</li>
      <li>routeRules：文章預先產生，「渲染實驗」頁每次請求在伺服器產生</li>
      <li>useSeoMeta、titleTemplate，以及用 server route 產生的 sitemap.xml</li>
      <li>找不到文章時回傳 404 與自訂錯誤頁</li>
    </ul>

    <h2>最新筆記</h2>
    <ul class="card-list">
      <ArticleCard v-for="a in articles?.slice(0, 3)" :key="a.slug" v-bind="a" />
    </ul>
    <p>
      <NuxtLink to="/articles">看全部 {{ articles?.length }} 篇筆記 →</NuxtLink>
    </p>

    <h2>原始碼</h2>
    <p>
      程式碼放在 <a href="https://github.com/necpoctt/nuxt-ssr-demo">GitHub</a>。作者的其他作品與文章請看
      <a href="https://necpoctt.github.io/">個人網站</a>。
    </p>
  </div>
</template>
