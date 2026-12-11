<template>
  <div class="flex justify-center m-4">
    <Box class="max-w-md w-full flex flex-col gap-y-4">
      <BoxTitle>{{ title }}</BoxTitle>
      <slot></slot>
    </Box>
  </div>
</template>

<script setup lang="ts">
export interface Props {
  title: string;
}

defineProps<Props>();
</script>
