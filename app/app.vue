<script setup lang="ts">
const repoUrl = 'https://github.com/necpoctt/nuxt-ssr-demo';

useHead({
  titleTemplate: (title) =>
    title ? `${title}｜廖哲皓 Howard Liao` : 'Nuxt SSR 範例｜廖哲皓 Howard Liao',
});
</script>

<template>
  <div>
    <header class="site-header">
      <NuxtLink to="/" class="brand">Nuxt SSR 範例</NuxtLink>
      <nav>
        <NuxtLink to="/articles">筆記</NuxtLink>
        <NuxtLink to="/lab">渲染實驗</NuxtLink>
        <NuxtLink to="/about">關於</NuxtLink>
      </nav>
    </header>
    <main>
      <NuxtPage />
    </main>
    <footer class="site-footer">
      作者：<a href="https://necpoctt.github.io/">廖哲皓 Howard Liao</a>・<a :href="repoUrl">原始碼</a>
    </footer>
  </div>
</template>
