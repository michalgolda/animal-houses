<template>
  <AuthCard :title="$t('page.login.name')">
    <div class="flex flex-row gap-x-2 normal-case" role="tablist">
      <button
        v-for="tab in tabs"
        :key="tab"
        type="button"
        role="tab"
        :aria-selected="mode === tab"
        class="flex-1 py-2 text-sm font-semibold border-b-2"
        :class="
          mode === tab
            ? 'border-primary text-tertiary'
            : 'border-gray-200 text-gray-400 hover:text-tertiary hover:border-gray-300'
        "
        @click="mode = tab"
      >
        {{ $t(`page.login.tab.${tab}`) }}
      </button>
    </div>

    <AuthFormPassword v-if="mode === 'password'" />
    <AuthFormMagicLink v-else />

    <div class="flex flex-row items-center gap-x-2 text-xs text-gray-400">
      <span class="flex-1 border-t border-gray-100"></span>
      {{ $t("page.login.separator") }}
      <span class="flex-1 border-t border-gray-100"></span>
    </div>

    <AuthOAuthButton provider="github" name="GitHub" icon-src="/github.svg" />

    <div class="flex flex-col gap-y-1 text-sm normal-case text-tertiary">
      <NuxtLink
        :to="localePath('forgot-password')"
        class="text-secondary underline"
      >
        {{ $t("page.login.NuxtLink.text.forgotPassword") }}
      </NuxtLink>
      <span>
        {{ $t("page.login.noAccount") }}
        <NuxtLink :to="localePath('register')" class="text-secondary underline">
          {{ $t("page.login.NuxtLink.text.register") }}
        </NuxtLink>
      </span>
    </div>
  </AuthCard>
</template>

<script setup lang="ts">
definePageMeta({ middleware: "guest" });

const tabs = ["password", "magicLink"] as const;
const mode = ref<(typeof tabs)[number]>("password");

const localePath = useLocalePath();

useHead({
  title: () => `Animal-Houses - ${$t("page.login.name")}`,
});
</script>
