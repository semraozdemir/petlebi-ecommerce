<script setup lang="ts">
import { ref } from 'vue';
import AppModalBackdrop from '~/components/atoms/AppModalBackdrop.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import AppLogo from '~/components/atoms/AppLogo.vue';
import { useUiStore } from '~/stores/ui';
import { useAuth } from '~/composables/useAuth';
import { MAIN_NAV_ITEMS } from '~/utils/navAndFooter';

const ui = useUiStore();
const auth = useAuth();
const expandedKey = ref<string | null>(null);

function toggleCategory(key: string): void {
  expandedKey.value = expandedKey.value === key ? null : key;
}

function closeMenu(): void {
  ui.closeMobileMenu();
}
</script>

<template>
  <AppModalBackdrop :open="ui.mobileMenuOpen" @close="closeMenu">
    <nav class="ptlb-mob-menu" aria-label="Mobil menü">
      <div class="ptlb-mob-head">
        <AppLogo :width="110" :height="32" />
        <button type="button" class="ptlb-mob-close" aria-label="Menüyü kapat" @click="closeMenu">
          <AppIcon name="x" :size="20" />
        </button>
      </div>

      <div class="ptlb-mob-auth">
        <template v-if="auth.isAuthenticated.value">
          <NuxtLink to="/hesabim" class="ptlb-mob-auth-link" @click="closeMenu">
            Hesabım ({{ auth.user.value?.firstName }})
          </NuxtLink>
          <NuxtLink to="/favorilerim" class="ptlb-mob-auth-link" @click="closeMenu">
            Favorilerim
          </NuxtLink>
        </template>
        <template v-else>
          <NuxtLink to="/giris" class="ptlb-mob-auth-link" @click="closeMenu">Giriş Yap</NuxtLink>
          <NuxtLink to="/uye-ol" class="ptlb-mob-auth-link is-primary" @click="closeMenu">Üye Ol</NuxtLink>
        </template>
      </div>

      <div class="ptlb-mob-list">
        <div v-for="item in MAIN_NAV_ITEMS" :key="item.to" class="ptlb-mob-item">
          <div class="ptlb-mob-row">
            <NuxtLink :to="item.to" class="ptlb-mob-link" @click="closeMenu">{{ item.label }}</NuxtLink>
            <button
              v-if="item.hasMegaMenu"
              type="button"
              class="ptlb-mob-expand"
              :aria-label="`${item.label} alt kategorileri`"
              @click="toggleCategory(item.id)"
            >
              <AppIcon :name="expandedKey === item.id ? 'chevron-up' : 'chevron-down'" :size="16" />
            </button>
          </div>
          <div v-if="expandedKey === item.id" class="ptlb-mob-sublist">
            <template v-if="item.subcategories?.length">
              <NuxtLink
                v-for="sub in item.subcategories"
                :key="sub.slug"
                :to="`/${sub.slug}`"
                class="ptlb-mob-sublink"
                @click="closeMenu"
              >
                {{ sub.name }}
              </NuxtLink>
            </template>
            <template v-else-if="item.gridCards?.length">
              <NuxtLink
                v-for="card in item.gridCards"
                :key="card.to"
                :to="card.to"
                class="ptlb-mob-sublink"
                @click="closeMenu"
              >
                {{ card.name }}
              </NuxtLink>
            </template>
          </div>
        </div>
      </div>

      <div class="ptlb-mob-footer">
        <NuxtLink to="/yardim" @click="closeMenu">Yardım &amp; SSS</NuxtLink>
        <NuxtLink to="/iletisim" @click="closeMenu">İletişim</NuxtLink>
      </div>
    </nav>
  </AppModalBackdrop>
</template>

<style scoped>
.ptlb-mob-menu {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: min(320px, 86vw);
  background: var(--color-white);
  display: flex;
  flex-direction: column;
}

.ptlb-mob-head {
  padding: 14px 16px;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ptlb-mob-close,
.ptlb-mob-expand {
  border: none;
  background: none;
  cursor: pointer;
}

.ptlb-mob-auth {
  padding: 12px 16px;
  display: flex;
  gap: 8px;
  border-bottom: 1px solid var(--color-border);
}

.ptlb-mob-auth-link {
  flex: 1;
  text-align: center;
  padding: 8px 10px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  color: var(--color-text);
}

.ptlb-mob-auth-link.is-primary {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-white);
}

.ptlb-mob-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px 16px;
}

.ptlb-mob-item {
  border-bottom: 1px solid var(--color-border);
}

.ptlb-mob-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ptlb-mob-link {
  flex: 1;
  padding: 12px 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  text-decoration: none;
}

.ptlb-mob-sublist {
  display: flex;
  flex-direction: column;
  padding: 0 0 10px 12px;
  gap: 2px;
}

.ptlb-mob-sublink {
  padding: 6px 8px;
  border-radius: 6px;
  font-size: 13px;
  color: var(--color-text-muted);
  text-decoration: none;
}

.ptlb-mob-sublink:hover {
  background: var(--color-bg-soft);
  color: var(--color-primary);
}

.ptlb-mob-footer {
  padding: 12px 16px;
  border-top: 1px solid var(--color-border);
  display: flex;
  gap: 16px;
  font-size: 13px;
}
</style>
