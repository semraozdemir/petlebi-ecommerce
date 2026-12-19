<template>
  <article class="ptlb-blog-card" @click="$emit('select', post)">
    <div class="ptlb-blog-card__img">
      <img :src="post.image" :alt="post.title" loading="lazy" referrerpolicy="no-referrer" />
    </div>
    <div class="ptlb-blog-card__body">
      <div class="ptlb-blog-card__meta">
        <span>{{ post.category }}</span>
        <span class="ptlb-blog-card__sep">|</span>
        <span>{{ post.date || post.readTime }}</span>
      </div>
      <h3 class="ptlb-blog-card__title line-clamp-2">{{ post.title }}</h3>
      <p class="ptlb-blog-card__desc line-clamp-2">{{ post.summary || post.excerpt }}</p>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { BlogPost } from '~/types'

defineProps<{
  post: BlogPost
}>()

defineEmits<{
  select: [post: BlogPost]
}>()
</script>

<style scoped>
.ptlb-blog-card {
  border: 1px solid var(--ptlb-soft-gray-3);
  border-radius: var(--ptlb-radius-lg);
  background: var(--ptlb-white);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  height: 100%;
  transition: box-shadow var(--ptlb-transition), border-color var(--ptlb-transition);
}
.ptlb-blog-card:hover {
  border-color: var(--ptlb-gray-200);
  box-shadow: var(--ptlb-shadow-md);
}
.ptlb-blog-card__img {
  overflow: hidden;
  background: var(--ptlb-light-gray);
}
.ptlb-blog-card__img img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  transition: transform var(--ptlb-transition);
}
.ptlb-blog-card:hover .ptlb-blog-card__img img {
  transform: scale(1.03);
}
.ptlb-blog-card__body {
  padding: 14px 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}
.ptlb-blog-card__meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--ptlb-gray);
}
.ptlb-blog-card__sep {
  color: var(--ptlb-soft-gray);
}
.ptlb-blog-card__title {
  font-size: 14px;
  font-weight: 700;
  color: var(--ptlb-body-color);
  line-height: 1.4;
}
.ptlb-blog-card__desc {
  font-size: 12.5px;
  color: var(--ptlb-muted);
  line-height: 1.5;
}
</style>
