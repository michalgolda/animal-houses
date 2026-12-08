<template>
  <Form
    v-slot="{ resetForm, setFieldValue, errors, meta }"
    :validation-schema="validationSchema"
    class="flex flex-col gap-4"
    @submit="(values) => emit('submit', values)"
  >
    <Field
      type="text"
      :label="$t('AttributeForm.Field.name.label')"
      name="name"
      v-bind="initialValues?.name && { defaultValue: initialValues.name }"
    />

    <Field
      is="select"
      :label="$t('AttributeForm.Field.type.label')"
      name="type"
      v-bind="initialValues?.type && { defaultValue: initialValues.type }"
      disabled
    >
      <option value="select" selected>
        {{ $t("AttributeForm.Field.type.option.select") }}
      </option>
    </Field>
    <AttributeValuesInput
      :default-values="initialValues.values"
      v-bind="
        meta.touched && errors.values ? { errorMessage: errors.values } : {}
      "
      :reset="reset"
      @update-values="(values) => setFieldValue('values', values)"
    />

    <ButtonPrimary type="submit">{{ submitButtonLabel }}</ButtonPrimary>
    <ButtonSecondary
      type="button"
      @click="
        initialValues
          ? (resetForm({ values: { ...resetValues } }), handleReset())
          : resetForm()
      "
    >
      {{ $t("AttributeForm.ButtonSecondary.text") }}
    </ButtonSecondary>
  </Form>
</template>

<script setup lang="ts">
import { Form, type GenericObject } from "vee-validate";

const validationSchema = useAttributeValidationSchema();

export interface Props {
  submitButtonLabel: string;
  initialValues?: {
    name?: string;
    type?: ProductAttributeType;
    values?: string[];
  };
}
const props = withDefaults(defineProps<Props>(), {
  initialValues: () => ({
    type: "select",
    values: [],
  }),
});

// Values used when resetting the form: the initial values plus one
// `value-<index>` field per attribute value rendered by AttributeValuesInput.
const resetValues = computed<GenericObject>(() => {
  const values: GenericObject = { ...props.initialValues };
  (props.initialValues.values ?? []).forEach((value, index) => {
    values[`value-${index}`] = value;
  });
  return values;
});

const emit = defineEmits<{ submit: [GenericObject] }>();

const reset = ref(false);

const handleReset = () => {
  reset.value = !reset.value;
};
</script>
