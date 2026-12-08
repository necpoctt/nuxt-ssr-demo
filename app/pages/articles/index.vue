<script setup lang="ts">
useSeoMeta({
  title: 'Nuxt 筆記',
  description:
    '廖哲皓（Howard Liao）整理的 Nuxt 筆記：檔案路由、routeRules、useFetch、useSeoMeta、server API 與 SSR 狀態管理。',
});

const { data: articles } = await useFetch('/api/articles');
</script>

<template>
  <div>
    <h1>Nuxt 筆記</h1>
    <p class="lead">列表資料來自 /api/articles，用 useFetch 在伺服器取得。</p>
    <ul class="card-list">
      <ArticleCard v-for="a in articles" :key="a.slug" v-bind="a" />
    </ul>
  </div>
</template>
