<template>
  <NuxtLayout name="search">
    <SearchResults />
  </NuxtLayout>
</template>

<script setup lang="ts">
useHead({
  title: () => `Animal-Houses - ${$t("page.search.name")}`,
});
</script>
