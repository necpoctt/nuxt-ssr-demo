<script setup lang="ts">
defineProps<{
  slug: string;
  title: string;
  summary: string;
  tags?: string[];
}>();
</script>

<template>
  <li class="card">
    <h3>
      <NuxtLink :to="`/articles/${slug}`">{{ title }}</NuxtLink>
    </h3>
    <p>{{ summary }}</p>
    <div v-if="tags?.length" class="tags">
      <span v-for="t in tags" :key="t" class="tag">{{ t }}</span>
    </div>
  </li>
</template>
