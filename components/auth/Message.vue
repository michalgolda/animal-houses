<template>
  <p
    v-if="text"
    :role="type === 'error' ? 'alert' : 'status'"
    class="text-sm normal-case"
    :class="type === 'error' ? 'text-red-500' : 'text-green-700'"
  >
    {{ text }}
  </p>
</template>

<script setup lang="ts">
export interface Props {
  text?: string | null;
  type?: "error" | "success";
}

withDefaults(defineProps<Props>(), {
  text: null,
  type: "error",
});
</script>
