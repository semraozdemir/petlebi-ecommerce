<template>
  <nav
    class="ptlb-nav"
    aria-label="Ana Kategoriler"
    @mouseenter="cancelClose"
    @mouseleave="scheduleClose"
  >
    <div class="ptlb-container ptlb-nav__inner">
      <ul class="ptlb-nav__list">
        <li
          v-for="item in MAIN_NAV_ITEMS"
          :key="item.id"
          class="ptlb-nav__item"
          :class="{ 'ptlb-nav__item--active': activeMenuId === item.id }"
          @mouseenter="openMega(item)"
        >
          <NuxtLink :to="item.to" class="ptlb-nav__link" @click="closeMegaImmediate">
            <span>{{ item.label }}</span>
            <AppBadge v-if="item.badge" variant="new">{{ item.badge }}</AppBadge>
          </NuxtLink>
        </li>
      </ul>
    </div>

    <div
      v-if="isMegaOpen"
      class="ptlb-mega-backdrop"
      @mouseenter="scheduleClose"
      @click="closeMegaImmediate"
    />

    <div
      v-if="activeCategoryItem && activeCategoryItem.subcategories"
      class="ptlb-mega"
      @mouseenter="cancelClose"
    >
      <div class="ptlb-container">
        <div class="ptlb-mega__panel">
          <ul class="ptlb-mega__left thin-scrollbar">
            <li
              v-for="(sub, idx) in activeCategoryItem.subcategories"
              :key="`${activeCategoryItem.id}-${sub.slug}-${idx}`"
              class="ptlb-mega__left-item"
              :class="{ 'ptlb-mega__left-item--active': activeSubIndex === idx }"
              @mouseenter="activeSubIndex = idx"
            >
              <NuxtLink :to="`/${sub.slug}`" class="ptlb-mega__left-link" @click="closeMegaImmediate">
                <span class="ptlb-mega__left-title">
                  <span>{{ sub.name }}</span>
                  <span class="ptlb-mega__count">{{ sub.count }}</span>
                </span>
                <AppIcon name="chevron-right" :size="15" class="ptlb-mega__chev" />
              </NuxtLink>
            </li>
          </ul>

          <div v-if="currentSub" :key="`${activeCategoryItem.id}-${activeSubIndex}`" class="ptlb-mega__right thin-scrollbar">
            <div class="ptlb-mega__group">
              <h4 class="ptlb-mega__group-title">{{ currentSub.name }} Kategorileri</h4>
              <div class="ptlb-mega__tiles">
                <NuxtLink :to="`/${currentSub.slug}`" class="ptlb-mega-tile" @click="closeMegaImmediate">
                  <div class="ptlb-mega-tile__box ptlb-mega-tile__box--all">
                    <AppIcon name="grid-plus" :size="28" />
                  </div>
                  <span class="ptlb-mega-tile__label">Tümünü Gör</span>
                </NuxtLink>

                <NuxtLink
                  v-for="child in currentSub.children"
                  :key="`${child.slug}-${child.name}`"
                  :to="`/${child.slug}`"
                  class="ptlb-mega-tile"
                  @click="closeMegaImmediate"
                >
                  <div class="ptlb-mega-tile__box">
                    <img
                      :src="getMegaItemImage(child.slug, child.name)"
                      :alt="child.name"
                      loading="eager"
                      referrerpolicy="no-referrer"
                      class="ptlb-mega-tile__img"
                    />
                  </div>
                  <span class="ptlb-mega-tile__label">{{ child.name }}</span>
                </NuxtLink>
              </div>
            </div>

            <div v-if="currentSub.related && currentSub.related.length" class="ptlb-mega__group">
              <h4 class="ptlb-mega__group-title">{{ currentSub.name }} ile İlgili Kategoriler</h4>
              <div class="ptlb-mega__tiles">
                <NuxtLink
                  v-for="rel in currentSub.related"
                  :key="`${rel.slug}-${rel.name}`"
                  :to="`/${rel.slug}`"
                  class="ptlb-mega-tile"
                  @click="closeMegaImmediate"
                >
                  <div class="ptlb-mega-tile__box">
                    <img
                      :src="getMegaItemImage(rel.slug, rel.name)"
                      :alt="rel.name"
                      loading="eager"
                      referrerpolicy="no-referrer"
                      class="ptlb-mega-tile__img"
                    />
                  </div>
                  <span class="ptlb-mega-tile__label">{{ rel.name }}</span>
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      v-else-if="activeGridItem && activeGridItem.gridCards"
      class="ptlb-mega"
      @mouseenter="cancelClose"
    >
      <div class="ptlb-container">
        <div class="ptlb-mega__cards-panel">
          <NuxtLink
            v-for="card in activeGridItem.gridCards"
            :key="card.name"
            :to="card.to"
            class="ptlb-mega-img-card"
            @click="closeMegaImmediate"
          >
            <img
              v-if="STATIC_MEGA_CARD_IMAGES[card.name]"
              :src="STATIC_MEGA_CARD_IMAGES[card.name]"
              :alt="card.name"
              width="110"
              height="110"
              referrerpolicy="no-referrer"
              class="ptlb-mega-img-card__icon"
            />
            <span class="ptlb-mega-img-card__title">{{ card.name }}</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import AppBadge from '~/components/atoms/AppBadge.vue'
import AppIcon from '~/components/atoms/AppIcon.vue'
import type { MainNavItem, SubCategoryGroup } from '~/types'
import { getMegaItemImage, MAIN_NAV_ITEMS, STATIC_MEGA_CARD_IMAGES } from '~/utils/navAndFooter'

const activeMenuId = ref<string | null>(null)
const activeSubIndex = ref<number>(0)
let closeTimer: ReturnType<typeof setTimeout> | null = null

const activeCategoryItem = computed<MainNavItem | undefined>(() =>
  MAIN_NAV_ITEMS.find((i) => i.id === activeMenuId.value && Boolean(i.subcategories))
)

const activeGridItem = computed<MainNavItem | undefined>(() =>
  MAIN_NAV_ITEMS.find((i) => i.id === activeMenuId.value && Boolean(i.gridCards))
)

const isMegaOpen = computed<boolean>(() => Boolean(activeCategoryItem.value || activeGridItem.value))

const currentSub = computed<SubCategoryGroup | null>(
  () => activeCategoryItem.value?.subcategories?.[activeSubIndex.value] || null
)

function cancelClose(): void {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
}

function scheduleClose(): void {
  cancelClose()
  closeTimer = setTimeout(() => {
    activeMenuId.value = null
  }, 130)
}

function closeMegaImmediate(): void {
  cancelClose()
  activeMenuId.value = null
}

function openMega(item: MainNavItem): void {
  cancelClose()
  if (item.hasMegaMenu) {
    if (activeMenuId.value !== item.id) {
      activeMenuId.value = item.id
      activeSubIndex.value = 0
    }
  } else {
    activeMenuId.value = null
  }
}

onBeforeUnmount(cancelClose)
</script>

<style scoped>
.ptlb-nav {
  position: relative;
  background: var(--ptlb-white);
  border-top: 1px solid var(--ptlb-soft-gray-3);
  border-bottom: 1px solid var(--ptlb-soft-gray-3);
}
.ptlb-nav__list {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.ptlb-nav__list::-webkit-scrollbar {
  display: none;
}
.ptlb-nav__item {
  position: relative;
  flex-shrink: 0;
}
.ptlb-nav__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 46px;
  padding: 0 9px;
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--ptlb-body-color);
  border-bottom: 2px solid transparent;
  transition: color var(--ptlb-transition-fast), border-color var(--ptlb-transition-fast);
}
@media (max-width: 1180px) {
  .ptlb-nav__link {
    padding: 0 6px;
    font-size: 13.5px;
  }
}
.ptlb-nav__item:hover .ptlb-nav__link,
.ptlb-nav__item--active .ptlb-nav__link,
.ptlb-nav__link.router-link-active {
  color: var(--ptlb-primary);
  border-bottom-color: var(--ptlb-primary);
}
.ptlb-mega-backdrop {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  height: 100vh;
  background: rgba(0, 0, 0, 0.28);
  z-index: calc(var(--z-megamenu) - 1);
}
.ptlb-mega {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: var(--z-megamenu);
  pointer-events: none;
}
.ptlb-mega > .ptlb-container {
  pointer-events: auto;
}
.ptlb-mega__panel {
  display: grid;
  grid-template-columns: 300px 1fr;
  background: var(--ptlb-white);
  border: 1px solid var(--ptlb-soft-gray-3);
  border-top: none;
  border-radius: 0 0 var(--ptlb-radius-lg) var(--ptlb-radius-lg);
  box-shadow: var(--ptlb-shadow-lg);
  height: 560px;
  overflow: hidden;
}
.ptlb-mega__left {
  background: var(--ptlb-light-gray);
  padding: 6px 0;
  border-right: 1px solid var(--ptlb-soft-gray-2);
  overflow-y: auto;
  height: 100%;
}
.ptlb-mega__left-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7.5px 16px;
  font-size: var(--ptlb-text-md);
  font-weight: 500;
  color: var(--ptlb-body-color);
  line-height: 1.35;
}
.ptlb-mega__left-title {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
.ptlb-mega__left-item--active .ptlb-mega__left-link,
.ptlb-mega__left-link:hover {
  background: var(--ptlb-white);
  color: var(--ptlb-primary);
  font-weight: 600;
}
.ptlb-mega__count {
  font-size: 11px;
  font-weight: 500;
  color: var(--ptlb-dark-gray);
  background: var(--ptlb-white);
  border: 1px solid var(--ptlb-soft-gray-2);
  padding: 0 7px;
  border-radius: var(--ptlb-radius-pill);
  line-height: 1.5;
  flex-shrink: 0;
}
.ptlb-mega__left-item--active .ptlb-mega__count {
  background: var(--ptlb-light-gray);
}
.ptlb-mega__chev {
  color: var(--ptlb-gray);
  flex-shrink: 0;
}
.ptlb-mega__left-item--active .ptlb-mega__chev {
  color: var(--ptlb-primary);
}
.ptlb-mega__right {
  padding: 20px 26px;
  overflow-y: auto;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.ptlb-mega__group-title {
  font-size: var(--ptlb-text-base);
  font-weight: 700;
  color: var(--ptlb-body-color);
  margin-bottom: 14px;
}
.ptlb-mega__tiles {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 16px 12px;
}
.ptlb-mega-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 7px;
}
.ptlb-mega-tile__box {
  width: 88px;
  height: 88px;
  border-radius: 10px;
  background: var(--ptlb-light-gray);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  border: 1px solid transparent;
  transition: border-color var(--ptlb-transition-fast), box-shadow var(--ptlb-transition-fast);
}
.ptlb-mega-tile:hover .ptlb-mega-tile__box {
  border-color: var(--ptlb-primary);
  box-shadow: var(--ptlb-shadow-sm);
}
.ptlb-mega-tile__box--all {
  color: var(--ptlb-body-color);
}
.ptlb-mega-tile:hover .ptlb-mega-tile__box--all {
  color: var(--ptlb-primary);
}
.ptlb-mega-tile__img {
  width: 66px;
  height: 66px;
  object-fit: contain;
  mix-blend-mode: multiply;
}
.ptlb-mega-tile__label {
  font-size: 12px;
  font-weight: 500;
  color: var(--ptlb-body-color);
  line-height: 1.3;
  max-width: 104px;
}
.ptlb-mega-tile:hover .ptlb-mega-tile__label {
  color: var(--ptlb-primary);
}
.ptlb-mega__cards-panel {
  background: var(--ptlb-white);
  border: 1px solid var(--ptlb-soft-gray-3);
  border-top: none;
  border-radius: 0 0 var(--ptlb-radius-lg) var(--ptlb-radius-lg);
  box-shadow: var(--ptlb-shadow-lg);
  padding: 28px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}
.ptlb-mega-img-card {
  height: 188px;
  padding: 16px 20px;
  border-radius: var(--ptlb-radius-lg);
  background: var(--ptlb-light-gray);
  border: 1px solid transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-align: center;
  transition:
    background-color var(--ptlb-transition-fast),
    border-color var(--ptlb-transition-fast),
    box-shadow var(--ptlb-transition-fast);
}
.ptlb-mega-img-card:hover {
  background: var(--ptlb-white);
  border-color: var(--ptlb-primary);
  box-shadow: var(--ptlb-shadow-sm);
}
.ptlb-mega-img-card__icon {
  width: 110px;
  height: 110px;
  object-fit: contain;
  display: block;
}
.ptlb-mega-img-card__title {
  font-size: var(--ptlb-text-base);
  font-weight: 600;
  color: var(--ptlb-body-color);
  line-height: 1.3;
}
.ptlb-mega-img-card:hover .ptlb-mega-img-card__title {
  color: var(--ptlb-primary);
}
@media (max-width: 1180px) {
  .ptlb-mega__tiles {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}
@media (max-width: 960px) {
  .ptlb-nav {
    display: none;
  }
}
</style>
