<template>
  <AttributeForm
    :submit-button-label="$t('AttributeFormAdd.submit_button_label')"
    @submit="onSubmit"
  />
</template>

<script setup lang="ts">
const modal = useAttributeModalAdd();
const attributeStorage = useAttributeStorage();
const onSubmit = (values) => {
  attributeStorage.createEntity({
    name: values.name,
    type: values.type,
    values: values.values,
  });
  modal.hide();
};
</script>
