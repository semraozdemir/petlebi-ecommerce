<script setup lang="ts">
import { computed } from 'vue';
import AppModalBackdrop from '~/components/atoms/AppModalBackdrop.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import AuthFormCard from '~/components/organisms/AuthFormCard.vue';
import { useUiStore } from '~/stores/ui';

const ui = useUiStore();
const route = useRoute();

const isOpen = computed(() => ui.activeDrawer?.type === 'login');
</script>

<template>
  <AppModalBackdrop :open="isOpen" @close="ui.closeDrawer">
    <div class="ptlb-login-modal" role="dialog" aria-label="Hızlı Giriş">
      <button type="button" class="ptlb-lm-close" aria-label="Kapat" @click="ui.closeDrawer">
        <AppIcon name="x" :size="20" />
      </button>
      <AuthFormCard
        mode="login"
        :allow-tab-switch="false"
        :redirect-to="route.fullPath"
        @success="ui.closeDrawer"
      />
    </div>
  </AppModalBackdrop>
</template>

<style scoped>
.ptlb-login-modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: min(440px, 94vw);
}

.ptlb-lm-close {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 2;
  border: none;
  background: none;
  cursor: pointer;
}
</style>
