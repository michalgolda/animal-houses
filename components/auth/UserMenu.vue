<template>
  <div class="flex items-center gap-x-2" v-bind="$attrs">
    <template v-if="user">
      <span
        class="text-sm text-tertiary font-semibold max-w-48 truncate"
        :title="email"
        >{{ email }}</span
      >
      <ButtonText
        type="button"
        class="disabled:opacity-60"
        :disabled="loading"
        @click="signOut"
      >
        {{ $t("AuthUserMenu.ButtonText.text") }}
      </ButtonText>
    </template>
    <NuxtLink
      v-else
      :to="localePath('login')"
      class="font-semibold rounded px-8 py-2 text-sm bg-primary hover:bg-primary/90 text-white whitespace-nowrap"
    >
      {{ $t("AuthUserMenu.NuxtLink.text") }}
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false });

const { user, loading, signOut } = useAuth();
const localePath = useLocalePath();

// useSupabaseUser() holds the session's JWT claims.
const email = computed(() => (user.value?.email as string | undefined) ?? "");
</script>
