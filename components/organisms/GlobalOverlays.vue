<script setup lang="ts">
import MiniCartDrawer from '~/components/organisms/MiniCartDrawer.vue';
import OffcanvasDrawer from '~/components/organisms/OffcanvasDrawer.vue';
import MobileMenuDrawer from '~/components/organisms/MobileMenuDrawer.vue';
import AddressFormModal from '~/components/organisms/AddressFormModal.vue';
import LoginModal from '~/components/organisms/LoginModal.vue';
import QuickViewModal from '~/components/organisms/QuickViewModal.vue';
import CookieConsentBar from '~/components/organisms/CookieConsentBar.vue';
import ToastNotification from '~/components/molecules/ToastNotification.vue';
import { useUiStore } from '~/stores/ui';

const ui = useUiStore();
</script>

<template>
  <ClientOnly>
    <MiniCartDrawer />
    <OffcanvasDrawer />
    <MobileMenuDrawer />
    <AddressFormModal />
    <LoginModal />
    <QuickViewModal />
    <CookieConsentBar />
    <ToastNotification :toast="ui.toast" />
  </ClientOnly>
</template>
