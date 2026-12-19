<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

const stickyTop = ref(136);
let resizeObserver: ResizeObserver | null = null;

function syncHeaderHeight(): void {
  if (typeof document === 'undefined') return;
  const header = document.querySelector('.ptlb-header');
  if (header) {
    stickyTop.value = Math.round(header.getBoundingClientRect().height) + 12;
  }
}

onMounted(() => {
  syncHeaderHeight();
  const header = document.querySelector('.ptlb-header');
  if (header && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(syncHeaderHeight);
    resizeObserver.observe(header);
  }
  window.addEventListener('resize', syncHeaderHeight);
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', syncHeaderHeight);
  }
});
</script>

<template>
  <div class="ptlb-container ptlb-listing" :style="{ '--ptlb-sticky-top': stickyTop + 'px' }">
    <slot name="breadcrumb" />
    <slot name="subcategories" />

    <div class="ptlb-listing__grid">
      <div class="ptlb-listing__aside">
        <slot name="sidebar" />
      </div>
      <div class="ptlb-listing__content">
        <slot name="header" />
        <slot name="brand-strip" />
        <slot name="products" />
        <slot name="pagination" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.ptlb-listing {
  padding-bottom: 24px;
}

.ptlb-listing__grid {
  display: grid;
  grid-template-columns: 208px 1fr;
  gap: 20px;
  align-items: start;
  margin-top: 14px;
}

.ptlb-listing__aside {
  position: sticky;
  top: var(--ptlb-sticky-top, 136px);
  z-index: 2;
  align-self: start;
}

.ptlb-listing__content {
  min-width: 0;
}

@media (max-width: 960px) {
  .ptlb-listing__grid {
    grid-template-columns: 1fr;
  }
  .ptlb-listing__aside {
    display: none;
  }
}
</style>
