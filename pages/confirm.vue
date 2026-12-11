<template>
  <AuthCard :title="$t('page.confirm.name')">
    <template v-if="errorDescription">
      <AuthMessage :text="errorDescription" />
      <NuxtLink
        :to="localePath('login')"
        class="text-sm normal-case text-secondary underline"
      >
        {{ $t("page.confirm.NuxtLink.text") }}
      </NuxtLink>
    </template>
    <p v-else class="text-sm normal-case text-tertiary">
      {{ $t("page.confirm.waiting") }}
    </p>
  </AuthCard>
</template>

<script setup lang="ts">
definePageMeta({ middleware: "guest" });

// OAuth / email-link callback. The Supabase client exchanges the PKCE
// `code` from the URL for a session on load; once the user is set we
// go back to the app.
const user = useSupabaseUser();
const route = useRoute();
const localePath = useLocalePath();

const errorDescription = computed(
  () =>
    (route.query.error_description as string | undefined) ??
    (route.query.error as string | undefined) ??
    null,
);

watch(
  user,
  (currentUser) => {
    if (currentUser) {
      navigateTo(localePath("index"), { replace: true });
    }
  },
  { immediate: true },
);

useHead({
  title: () => `Animal-Houses - ${$t("page.confirm.name")}`,
});
</script>
