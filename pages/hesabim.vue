<script setup lang="ts">
import AppIcon from '~/components/atoms/AppIcon.vue';
import AppTag from '~/components/atoms/AppTag.vue';
import { useAuth } from '~/composables/useAuth';
import { useUiStore } from '~/stores/ui';

definePageMeta({
  layout: 'account',
  middleware: 'auth',
});

useSeoMeta({
  title: 'Hesabım | Petlebi.com',
});

const auth = useAuth();
const ui = useUiStore();
const router = useRouter();
const route = useRoute();

const navLinks = [
  { to: '/hesabim', label: 'Profilim & Dostlarım', icon: 'user', exact: true },
  { to: '/hesabim/siparislerim', label: 'Siparişlerim', icon: 'package', exact: false },
  { to: '/hesabim/adreslerim', label: 'Adreslerim', icon: 'map-pin', exact: false },
  { to: '/hesabim/favorilerim', label: 'Favorilerim', icon: 'heart', exact: false },
  { to: '/hesabim/yorumlarim', label: 'Değerlendirmelerim', icon: 'star', exact: false },
];

async function handleLogout(): Promise<void> {
  await auth.logout();
  ui.notify('Çıkış yapıldı.', 'info');
  await router.push('/');
}
</script>

<template>
  <div class="ptlb-acc-grid">
    <aside class="ptlb-acc-sidebar">
      <div class="ptlb-acc-user">
        <div class="ptlb-acc-avatar">
          {{ auth.user.value?.firstName?.charAt(0) || 'P' }}
        </div>
        <div>
          <strong>{{ auth.user.value?.firstName }} {{ auth.user.value?.lastName }}</strong>
          <div class="ptlb-acc-email">{{ auth.user.value?.email }}</div>
        </div>
      </div>

      <div class="ptlb-acc-pp">
        <AppTag variant="success">Para Puan</AppTag>
        <strong>{{ auth.paraPuanBalance.value.toFixed(2) }} TL</strong>
      </div>

      <nav class="ptlb-acc-nav" aria-label="Hesap menüsü">
        <NuxtLink
          v-for="item in navLinks"
          :key="item.to"
          :to="item.to"
          class="ptlb-acc-link"
          :class="{
            'is-active': item.exact ? route.path === item.to : route.path.startsWith(item.to),
          }"
        >
          <AppIcon :name="item.icon" :size="16" />
          <span>{{ item.label }}</span>
        </NuxtLink>

        <button type="button" class="ptlb-acc-link is-logout" @click="handleLogout">
          <AppIcon name="log-out" :size="16" />
          <span>Çıkış Yap</span>
        </button>
      </nav>
    </aside>

    <section class="ptlb-acc-content">
      <NuxtPage />
    </section>
  </div>
</template>

<style scoped>
.ptlb-acc-grid {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 22px;
  align-items: start;
}

.ptlb-acc-sidebar {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 18px;
}

.ptlb-acc-user {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.ptlb-acc-avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--color-primary);
  color: var(--color-white);
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
}

.ptlb-acc-email {
  font-size: 12px;
  color: var(--color-text-muted);
  word-break: break-all;
}

.ptlb-acc-pp {
  background: #f5fbf2;
  border: 1px solid #ccead6;
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
  font-size: 13.5px;
}

.ptlb-acc-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ptlb-acc-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--color-text);
  text-decoration: none;
  border: none;
  background: transparent;
  width: 100%;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
}

.ptlb-acc-link:hover,
.ptlb-acc-link.is-active {
  background: #fff5f5;
  color: var(--color-primary);
  font-weight: 700;
}

.ptlb-acc-link.is-logout {
  margin-top: 8px;
  border-top: 1px solid var(--color-border);
  padding-top: 14px;
  color: var(--color-text-muted);
}

.ptlb-acc-content {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 22px;
  min-width: 0;
}

@media (max-width: 860px) {
  .ptlb-acc-grid {
    grid-template-columns: 1fr;
  }
}
</style>
