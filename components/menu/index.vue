<template>
  <div class="columns-2 gap-0">
    <MenuItem
      to="/products"
      :name="$t('Menu.item.products.name')"
      icon-src="/products.svg"
    />
    <MenuItem
      to="/attributes"
      :name="$t('Menu.item.attributes.name')"
      icon-src="/attributes.svg"
    />
  </div>
</template>
