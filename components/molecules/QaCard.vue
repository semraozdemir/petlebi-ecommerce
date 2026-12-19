<template>
  <article class="ptlb-qa-card">
    <div class="ptlb-qa-card__avatar">
      <img
        v-if="item.avatar"
        :src="item.avatar"
        :alt="item.author"
        loading="lazy"
        referrerpolicy="no-referrer"
      />
      <AppIcon v-else name="paw" :size="20" class="ptlb-qa-card__paw" />
    </div>

    <div class="ptlb-qa-card__body">
      <h3 class="ptlb-qa-card__q line-clamp-2">{{ item.question }}</h3>

      <div class="ptlb-qa-card__stats">
        <span class="ptlb-qa-card__stat">
          <AppIcon name="eye" :size="13" />
          {{ item.viewsCount || 48 }}
        </span>
        <span class="ptlb-qa-card__stat">
          <AppIcon name="info" :size="13" />
          {{ item.answersCount ?? 0 }}
        </span>
      </div>

      <div class="ptlb-qa-card__author">{{ item.author }} sordu.</div>
      <div v-if="item.repliedBy" class="ptlb-qa-card__reply line-clamp-1">
        ↳ <strong>{{ item.repliedBy }}</strong> cevap verdi. {{ item.date }}
      </div>
      <div v-else class="ptlb-qa-card__reply line-clamp-1">
        {{ item.date }}
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import AppIcon from '~/components/atoms/AppIcon.vue'
import type { QaItem } from '~/types'

defineProps<{
  item: QaItem
}>()
</script>

<style scoped>
.ptlb-qa-card {
  border: 1px solid var(--ptlb-soft-gray-3);
  border-radius: var(--ptlb-radius-lg);
  background: var(--ptlb-white);
  padding: 15px 16px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  height: 100%;
  transition: box-shadow var(--ptlb-transition), border-color var(--ptlb-transition);
}
.ptlb-qa-card:hover {
  border-color: var(--ptlb-gray-200);
  box-shadow: var(--ptlb-shadow-sm);
}
.ptlb-qa-card__avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--ptlb-light-gray);
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ptlb-qa-card__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ptlb-qa-card__paw {
  color: var(--ptlb-gray-300);
}
.ptlb-qa-card__body {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.ptlb-qa-card__q {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ptlb-body-color);
  line-height: 1.38;
  min-height: 37px;
}
.ptlb-qa-card__stats {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  font-weight: 600;
  color: var(--ptlb-dark-gray);
}
.ptlb-qa-card__stat {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.ptlb-qa-card__author {
  font-size: 12px;
  color: var(--ptlb-gray);
  margin-top: 2px;
}
.ptlb-qa-card__reply {
  font-size: 12px;
  color: var(--ptlb-muted);
}
.ptlb-qa-card__reply strong {
  font-weight: 600;
  color: var(--ptlb-dark-gray);
}
</style>
