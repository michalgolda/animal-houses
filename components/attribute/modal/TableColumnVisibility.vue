<template>
  <Modal
    :title="$t('AttributeModalTableColumnVisibility.title')"
    :show="!modal.state.value.hidden"
    @close="modal.hide()"
  >
    <TableColumnVisibilitySelect
      :columns="columnVisibility.columns.value"
      :is-visible="columnVisibility.isVisible"
      @toggle="
        (columnName) => columnVisibility.toggleColumnVisibility(columnName)
      "
      @reset="columnVisibility.reset"
    />
  </Modal>
</template>

<script setup lang="ts">
const columnVisibility = useAttributeTableColumnVisibility();
const modal = useAttributeModalTableColumnVisibility();
</script>
