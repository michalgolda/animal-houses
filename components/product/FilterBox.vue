<template>
  <Box class="lg:w-96 w-full h-min lg:sticky lg:top-4" v-bind="$attrs">
    <div class="flex items-start justify-between">
      <BoxTitle>{{ $t("ProductFilterBox.title") }}</BoxTitle>
      <ButtonText class="lg:hidden" @click="handleToggle">{{
        isHidden
          ? $t("ProductFilterBox.ButtonText.text.show")
          : $t("ProductFilterBox.ButtonText.text.hide")
      }}</ButtonText>
    </div>
    <Form
      v-show="!isHidden"
      v-slot="{ resetForm }"
      class="mt-4 flex flex-col gap-y-4"
    >
      <div class="mt-4 flex flex-col gap-y-4 max-h-96 overflow-y-auto">
        <Field
          is="select"
          v-for="attribute in attributeStorage.entities.value"
          :key="attribute.id"
          :name="attribute.name"
          :label="attribute.name"
          @change="(e: any) => handleChange(e, attribute.id)"
        >
          <option value="" selected>
            {{ $t("ProductFilterBox.Field.option.any") }}
          </option>
          <option v-for="value in attribute.values" :key="value" :value="value">
            {{ value }}
          </option>
        </Field>
      </div>

      <div class="flex flex-row gap-4 lg:flex-col">
        <ButtonSecondary
          type="button"
          class="lg:w-full w-full"
          @click="(resetForm(), filter.resetFilter())"
        >
          {{ $t("ProductFilterBox.ButtonSecondary.text") }}</ButtonSecondary
        >
      </div>
    </Form>
  </Box>
</template>

<script setup lang="ts">
import { Form } from "vee-validate";

const filter = useFilter();
const attributeStorage = useAttributeStorage();

const isHidden = ref(false);

const handleChange = (e: Event, attributeId: string) => {
  filter.setFilter(attributeId, (e.target as HTMLSelectElement).value);
};

const handleToggle = () => (isHidden.value = !isHidden.value);
</script>
