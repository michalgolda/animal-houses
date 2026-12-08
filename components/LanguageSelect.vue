<template>
  <Field
    is="select"
    name="language"
    v-bind="$attrs"
    @change="handleChangeLanguage"
  >
    <option
      v-for="language in locales"
      :key="language.code"
      :value="language.code"
      :selected="language.code === locale"
    >
      {{ language.code.toUpperCase() }}
    </option>
  </Field>
</template>

<script setup lang="ts">
const { locale, locales, setLocale } = useI18n();

const handleChangeLanguage = (e: Event) => {
  setLocale((e.target as HTMLSelectElement).value as typeof locale.value);
};
</script>
