<template></template>

<script setup lang="ts">
const localePath = useLocalePath();

await navigateTo(localePath("products"));
</script>
