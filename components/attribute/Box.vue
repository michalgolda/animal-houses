<template>
  <Box class="pb-0 h-min">
    <div class="flex flex-row align-start justify-between">
      <BoxTitle>{{ $t("AttributeBox.title") }}</BoxTitle>
      <ButtonPrimary @click="modal.show()">{{
        $t("AttributeBox.ButtonPrimary.text")
      }}</ButtonPrimary>
    </div>
    <AttributeTable class="mt-2" />
  </Box>
</template>

<script setup lang="ts">
const modal = useAttributeModalAdd();
</script>
