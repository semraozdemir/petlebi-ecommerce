<template>
  <section v-if="banners.length" class="ptlb-featured">
    <div class="ptlb-featured__grid">
      <NuxtLink
        v-for="(banner, idx) in banners"
        :key="banner.id ?? idx"
        :to="banner.to"
        class="ptlb-featured__card"
      >
        <img
          :src="banner.image"
          :alt="banner.alt || banner.title || 'Petlebi Fırsat'"
          loading="lazy"
          referrerpolicy="no-referrer"
          class="ptlb-featured__img"
        />
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { FeaturedBanner } from '~/types'

defineProps<{
  banners: FeaturedBanner[]
}>()
</script>

<style scoped>
.ptlb-featured {
  margin-top: 32px;
}
.ptlb-featured__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.ptlb-featured__card {
  display: block;
  border-radius: var(--ptlb-radius-xl);
  overflow: hidden;
  border: 1px solid var(--ptlb-soft-gray-3);
  transition: transform var(--ptlb-transition), box-shadow var(--ptlb-transition);
}
.ptlb-featured__card:hover {
  transform: translateY(-2px);
  box-shadow: var(--ptlb-shadow-md);
}
.ptlb-featured__img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
}
@media (max-width: 820px) {
  .ptlb-featured__grid {
    grid-template-columns: 1fr;
  }
}
</style>
