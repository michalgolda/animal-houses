<template>
  <div class="flex flex-col gap-y-2 normal-case">
    <Button
      type="button"
      class="border border-solid border-gray-200 text-tertiary hover:bg-gray-50 disabled:opacity-60"
      :disabled="loading"
      @click="signInWithProvider(provider)"
    >
      <img :src="iconSrc" alt="" width="20" height="20" />
      {{ $t("AuthOAuthButton.Button.text", { provider: name }) }}
    </Button>
    <AuthMessage :text="error" />
  </div>
</template>

<script setup lang="ts">
import type { OAuthProvider } from "~/composables/auth/useAuth";

export interface Props {
  provider: OAuthProvider;
  name: string;
  iconSrc: string;
}

defineProps<Props>();

const { loading, error, signInWithProvider } = useAuth();
</script>
