<template>
  <Modal
    :title="$t('ProductModalTableColumnVisibility.title')"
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
const columnVisibility = useProductTableColumnVisibility();
const modal = useProductModalTableColumnVisibility();
</script>
