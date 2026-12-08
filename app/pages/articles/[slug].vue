<script setup lang="ts">
const route = useRoute();
const slug = route.params.slug as string;

const { data, error } = await useFetch(`/api/articles/${slug}`);

// 找不到文章：回傳 404，顯示 error.vue
if (error.value || !data.value) {
  throw createError({ statusCode: 404, statusMessage: '找不到這篇筆記', fatal: true });
}

const article = computed(() => data.value!.article);
const siteUrl = useRuntimeConfig().public.siteUrl;

useSeoMeta({
  title: () => article.value.title,
  description: () => article.value.summary,
  ogTitle: () => article.value.title,
  ogDescription: () => article.value.summary,
  ogType: 'article',
});

useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/articles/${slug}` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: article.value.title,
        description: article.value.summary,
        datePublished: article.value.date,
        inLanguage: 'zh-Hant-TW',
        author: { '@type': 'Person', name: '廖哲皓 Howard Liao', url: 'https://necpoctt.github.io/' },
      }),
    },
  ],
});
</script>

<template>
  <article v-if="data">
    <p class="meta">
      <NuxtLink to="/articles">筆記</NuxtLink> ・ {{ article.date }} ・ 廖哲皓 Howard Liao
    </p>
    <h1>{{ article.title }}</h1>
    <p class="lead">{{ article.summary }}</p>

    <section v-for="s in article.sections" :key="s.heading">
      <h2>{{ s.heading }}</h2>
      <p v-for="p in s.paragraphs" :key="p">{{ p }}</p>
      <pre v-if="s.code"><code>{{ s.code }}</code></pre>
    </section>

    <nav class="pager">
      <NuxtLink v-if="data.prev" :to="`/articles/${data.prev.slug}`">← {{ data.prev.title }}</NuxtLink>
      <span v-else />
      <NuxtLink v-if="data.next" :to="`/articles/${data.next.slug}`">{{ data.next.title }} →</NuxtLink>
      <span v-else />
    </nav>
  </article>
</template>
