<template>
  <section v-if="slides.length" class="ptlb-hero" @mouseenter="pause" @mouseleave="start">
    <div class="ptlb-hero__viewport">
      <NuxtLink :to="currentSlide.to" class="ptlb-hero__banner-link">
        <img
          :src="currentSlide.image"
          :alt="currentSlide.alt || currentSlide.title || 'Petlebi Kampanya'"
          referrerpolicy="no-referrer"
          class="ptlb-hero__banner-img"
        />
      </NuxtLink>

      <button type="button" class="ptlb-hero__arrow ptlb-hero__arrow--prev" aria-label="Önceki slayt" @click="prev">
        <AppIcon name="chevron-left" :size="20" />
      </button>
      <button type="button" class="ptlb-hero__arrow ptlb-hero__arrow--next" aria-label="Sonraki slayt" @click="next">
        <AppIcon name="chevron-right" :size="20" />
      </button>

      <div class="ptlb-hero__counter">
        {{ currentIndex + 1 }} / {{ slides.length }}
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '~/components/atoms/AppIcon.vue'
import type { HeroSlide } from '~/types'

const props = defineProps<{
  slides: HeroSlide[]
}>()

const currentIndex = ref<number>(0)
let timer: ReturnType<typeof setInterval> | null = null

const currentSlide = computed<HeroSlide>(() => props.slides[currentIndex.value] || props.slides[0]!)

function next(): void {
  if (!props.slides.length) return
  currentIndex.value = (currentIndex.value + 1) % props.slides.length
}

function prev(): void {
  if (!props.slides.length) return
  currentIndex.value = (currentIndex.value - 1 + props.slides.length) % props.slides.length
}

function start(): void {
  pause()
  timer = setInterval(next, 5200)
}

function pause(): void {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

onMounted(start)
onBeforeUnmount(pause)
</script>

<style scoped>
.ptlb-hero {
  margin-top: 18px;
}
.ptlb-hero__viewport {
  position: relative;
  border-radius: var(--ptlb-radius-xl);
  overflow: hidden;
  border: 1px solid var(--ptlb-soft-gray-3);
  background: var(--ptlb-light-gray);
}
.ptlb-hero__banner-link {
  display: block;
  width: 100%;
}
.ptlb-hero__banner-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
}
.ptlb-hero__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--ptlb-white);
  color: var(--ptlb-body-color);
  box-shadow: var(--ptlb-shadow-md);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all var(--ptlb-transition-fast);
}
.ptlb-hero__arrow:hover {
  background: var(--ptlb-primary);
  color: var(--ptlb-white);
}
.ptlb-hero__arrow--prev {
  left: 14px;
}
.ptlb-hero__arrow--next {
  right: 14px;
}
.ptlb-hero__counter {
  position: absolute;
  right: 18px;
  bottom: 16px;
  padding: 4px 12px;
  border-radius: var(--ptlb-radius-pill);
  background: rgba(26, 26, 26, 0.72);
  color: var(--ptlb-white);
  font-size: var(--ptlb-text-xs);
  font-weight: 600;
}
</style>
