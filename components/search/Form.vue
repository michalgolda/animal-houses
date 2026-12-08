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
      @change="handleChangeRange"
    >
      <option
        v-for="[range, rangeName] in ranges"
        :key="range"
        :value="range"
        :selected="range === search.state.value.range"
      >
        {{ rangeName }}
      </option>
    </Field>
  </form>
</template>

<script setup lang="ts">
const search = useSearch();

const ranges = ref([
  ["all", $t("SearchForm.ranges.all")],
  ["products", $t("SearchForm.ranges.products")],
  ["attributes", $t("SearchForm.ranges.attributes")],
]);

const handleChangePhrase = (e: any) => {
  search.state.value.phrase = e.target.value;
  search.state.value.isActive = e.target.value !== "";
};

const handleChangeRange = (e: any) => {
  search.state.value.range = e.target.value;
};
</script>
