<template>
  <NuxtLayout name="attributes">
    <AttributeBox />
  </NuxtLayout>

  <!-- Modals -->
  <AttributeModalAdd />
  <AttributeModalEdit />
  <AttributeModalTableColumnVisibility />
</template>

<script setup lang="ts">
useHead({
  title: () => `Animal-Houses - ${$t("page.attributes.name")}`,
});
</script>
