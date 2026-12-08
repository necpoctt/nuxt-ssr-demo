<script setup lang="ts">
useSeoMeta({
  title: '關於這個範例',
  description: '關於廖哲皓（Howard Liao）的 Nuxt SSR 範例網站：使用的技術、檔案結構與原始碼。',
});
</script>

<template>
  <div>
    <h1>關於這個範例</h1>
    <p>
      我是廖哲皓（Howard Liao），台北的 Principal Engineer，寫前端 14 年以上，Vue 從 2.x 一路用到 3.x。
      需要 SEO 或更快首屏的 Vue 專案，我通常會選 Nuxt。這個網站是我整理 Nuxt 觀念時做的範例，內容和程式碼都公開。
    </p>

    <h2>使用的技術</h2>
    <ul>
      <li>Nuxt 4（Nuxt 3 的寫法也適用）</li>
      <li>Vue 3、TypeScript、Nitro server API</li>
      <li>部署在 Vercel</li>
    </ul>

    <h2>相關連結</h2>
    <ul>
      <li><a href="https://github.com/necpoctt/nuxt-ssr-demo">GitHub 原始碼</a></li>
      <li><a href="https://necpoctt.github.io/">個人網站：作品與文章</a></li>
      <li><a href="https://medium.com/@necpoctt">Medium 技術文章</a></li>
    </ul>
  </div>
</template>
