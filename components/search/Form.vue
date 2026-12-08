<template>
  <form class="flex flex-row md:ml-8 md:mr-auto w-full max-w-md">
    <Field
      name="search-phrase"
      type="text"
      :placeholder="$t('SearchForm.placeholder')"
      class="rounded-e-none w-full"
      :value="search.state.value.phrase"
      @input="handleChangePhrase"
    />
    <Field
      is="select"
      name="search-range"
      class="rounded-s-none border-l border-l-gray-100"
      :value="search.state.value.range"
      @change="handleChangeRange"
    >
      <option v-for="[range, rangeName] in ranges" :key="range" :value="range">
        {{ rangeName }}
      </option>
    </Field>
  </form>
</template>

<script setup lang="ts">
const search = useSearch();

const ranges = computed(() => [
  ["all", $t("SearchForm.ranges.all")],
  ["products", $t("SearchForm.ranges.products")],
  ["attributes", $t("SearchForm.ranges.attributes")],
]);

const handleChangePhrase = (e: Event) => {
  const phrase = (e.target as HTMLInputElement).value;
  search.state.value.phrase = phrase;
  search.state.value.isActive = phrase !== "";
};

const handleChangeRange = (e: Event) => {
  search.state.value.range = (e.target as HTMLSelectElement)
    .value as SearchRange;
};
</script>
