<script setup lang="ts">
import AuthFormCard from '~/components/organisms/AuthFormCard.vue';

definePageMeta({
  layout: 'auth',
  middleware: 'guest',
});

useSeoMeta({
  title: 'Üye Ol | Petlebi.com',
});
</script>

<template>
  <AuthFormCard mode="register" redirect-to="/hesabim" />
</template>
