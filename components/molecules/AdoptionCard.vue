<template>
  <article
    class="ptlb-adoption-card"
    :class="{ 'ptlb-adoption-card--compact': compact }"
    @click="$emit('select', listing)"
  >
    <div class="ptlb-adoption-card__visual">
      <img :src="listing.image" :alt="listing.name" loading="lazy" referrerpolicy="no-referrer" />
    </div>

    <div v-if="compact" class="ptlb-adoption-card__compact-body">
      <span class="ptlb-adoption-card__date">{{ listing.age || '02.12.2026' }}</span>
      <h3 class="ptlb-adoption-card__compact-title line-clamp-2">{{ listing.name }}</h3>
    </div>

    <div v-else class="ptlb-adoption-card__body">
      <div class="ptlb-adoption-card__meta">
        <span class="ptlb-adoption-card__species">{{ listing.species }}</span>
        <span class="ptlb-adoption-card__city">{{ listing.city || listing.age }}</span>
      </div>
      <h3 class="ptlb-adoption-card__title line-clamp-2">{{ listing.name }}</h3>
      <p class="ptlb-adoption-card__story line-clamp-2">{{ listing.story }}</p>
      <AppButton variant="outline" size="sm" block @click.stop="$emit('select', listing)">
        İlanı İncele
      </AppButton>
    </div>
  </article>
</template>

<script setup lang="ts">
import AppButton from '~/components/atoms/AppButton.vue'
import type { AdoptionListing } from '~/types'

withDefaults(
  defineProps<{
    listing: AdoptionListing
    compact?: boolean
  }>(),
  {
    compact: false
  }
)

defineEmits<{
  select: [listing: AdoptionListing]
}>()
</script>

<style scoped>
.ptlb-adoption-card {
  border: 1px solid var(--ptlb-soft-gray-3);
  border-radius: var(--ptlb-radius-lg);
  background: var(--ptlb-white);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: box-shadow var(--ptlb-transition), border-color var(--ptlb-transition);
}
.ptlb-adoption-card:hover {
  border-color: var(--ptlb-gray-200);
  box-shadow: var(--ptlb-shadow-sm);
}
.ptlb-adoption-card--compact {
  border: none;
  border-radius: 5px;
  background: transparent;
  box-shadow: none;
  padding: 6px;
}
.ptlb-adoption-card--compact:hover {
  box-shadow: none;
}
.ptlb-adoption-card__visual {
  overflow: hidden;
  background: var(--ptlb-light-gray);
}
.ptlb-adoption-card--compact .ptlb-adoption-card__visual {
  width: 164px;
  height: 164px;
  border-radius: 5px;
  transition: box-shadow var(--ptlb-transition-fast);
}
.ptlb-adoption-card--compact:hover .ptlb-adoption-card__visual {
  box-shadow: 0 2px 12px rgba(26, 26, 26, 0.16);
}
.ptlb-adoption-card__visual img {
  width: 100%;
  height: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}
.ptlb-adoption-card__compact-body {
  padding: 8px 4px 2px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.ptlb-adoption-card__date {
  font-size: 13px;
  font-weight: 500;
  color: #888888;
  line-height: 1.3;
}
.ptlb-adoption-card__compact-title {
  font-size: 14px;
  font-weight: 400;
  color: #1a1a1a;
  line-height: 1.38;
}
.ptlb-adoption-card__body {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}
.ptlb-adoption-card__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: var(--ptlb-text-xs);
  color: var(--ptlb-muted);
}
.ptlb-adoption-card__species {
  font-weight: 600;
  color: var(--ptlb-dark-gray);
}
.ptlb-adoption-card__title {
  font-size: var(--ptlb-text-base);
  font-weight: 600;
  color: var(--ptlb-body-color);
  line-height: 1.38;
}
.ptlb-adoption-card__story {
  font-size: var(--ptlb-text-sm);
  color: var(--ptlb-muted);
  margin-bottom: auto;
}
</style>
