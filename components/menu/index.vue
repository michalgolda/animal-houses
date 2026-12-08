<template>
  <div class="columns-2 gap-0">
    <MenuItem
      :to="localePath('products')"
      :name="$t('Menu.item.products.name')"
      icon-src="/products.svg"
    />
    <MenuItem
      :to="localePath('attributes')"
      :name="$t('Menu.item.attributes.name')"
      icon-src="/attributes.svg"
    />
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath();
</script>
