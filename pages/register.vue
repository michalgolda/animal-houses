<template>
  <AuthCard :title="$t('page.register.name')">
    <AuthFormRegister />
    <AuthOAuthButton provider="github" name="GitHub" icon-src="/github.svg" />
    <span class="text-sm normal-case text-tertiary">
      {{ $t("page.register.hasAccount") }}
      <NuxtLink :to="localePath('login')" class="text-secondary underline">
        {{ $t("page.register.NuxtLink.text") }}
      </NuxtLink>
    </span>
  </AuthCard>
</template>

<script setup lang="ts">
definePageMeta({ middleware: "guest" });

const localePath = useLocalePath();

useHead({
  title: () => `Animal-Houses - ${$t("page.register.name")}`,
});
</script>
