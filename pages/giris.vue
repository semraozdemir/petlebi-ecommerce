<script setup lang="ts">
import { computed } from 'vue';
import AuthFormCard from '~/components/organisms/AuthFormCard.vue';

definePageMeta({
  layout: 'auth',
  middleware: 'guest',
});

const route = useRoute();
const redirectTo = computed(() => {
  const r = route.query.redirect;
  return typeof r === 'string' && r.startsWith('/') ? r : '/hesabim';
});

useSeoMeta({
  title: 'Üye Girişi | Petlebi.com',
});
</script>

<template>
  <AuthFormCard mode="login" :redirect-to="redirectTo" />
</template>
