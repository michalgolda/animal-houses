<template>
  <Field
    is="select"
    name="currency"
    :value="currency.state.value.code"
    v-bind="$attrs"
    @change="handleChangeCurrency"
  >
    <option
      v-for="currencyCode in ['PLN', 'EUR', 'USD']"
      :key="currencyCode"
      :value="currencyCode"
    >
      {{ currencyCode }}
    </option>
  </Field>
</template>

<script setup lang="ts">
const currency = useCurrency();

const handleChangeCurrency = (e: Event) => {
  currency.state.value.code = (e.target as HTMLSelectElement)
    .value as CurrencyCode;
};
</script>
