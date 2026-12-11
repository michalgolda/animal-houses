<template>
  <AuthCard :title="$t('page.forgotPassword.name')">
    <AuthFormForgotPassword />
    <NuxtLink
      :to="localePath('login')"
      class="text-sm normal-case text-secondary underline"
    >
      {{ $t("page.forgotPassword.NuxtLink.text") }}
    </NuxtLink>
  </AuthCard>
</template>

<script setup lang="ts">
definePageMeta({ middleware: "guest" });

const localePath = useLocalePath();

useHead({
  title: () => `Animal-Houses - ${$t("page.forgotPassword.name")}`,
});
</script>
