<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps<{ error: NuxtError }>();

useHead({
  title: props.error.statusCode === 404 ? '找不到這一頁｜廖哲皓 Howard Liao' : '發生錯誤｜廖哲皓 Howard Liao',
  meta: [{ name: 'robots', content: 'noindex' }],
});
</script>

<template>
  <main>
    <h1>{{ error.statusCode === 404 ? '找不到這一頁' : '發生錯誤' }}</h1>
    <p>網址可能打錯了。</p>
    <button type="button" @click="clearError({ redirect: '/' })">回首頁</button>
  </main>
</template>
