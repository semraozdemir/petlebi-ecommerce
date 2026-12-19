<script setup lang="ts">
import AuthFormCard from '~/components/organisms/AuthFormCard.vue';

definePageMeta({
  layout: 'auth',
  middleware: 'guest',
});

useSeoMeta({
  title: 'Şifremi Unuttum | Petlebi.com',
});
</script>

<template>
  <AuthFormCard mode="reset" />
</template>
