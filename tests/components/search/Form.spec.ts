import { describe, it, expect } from "vitest";
import { nextTick } from "vue";
import { renderSuspended } from "@nuxt/test-utils/runtime";
import SearchForm from "@@/components/search/Form.vue";

describe("SearchForm component", () => {
  it("translates range options after locale change", async () => {
    const { $i18n } = useNuxtApp();
    const container = await renderSuspended(SearchForm);

    const optionTexts = () =>
      Array.from(container.container.querySelectorAll("option")).map((option) =>
        option.textContent?.trim(),
      );

    expect(optionTexts()).toEqual(["All", "Products", "Attributes"]);

    try {
      await $i18n.setLocale("pl");
      await nextTick();

      expect(optionTexts()).toEqual(["Wszystko", "Produkty", "Atrybuty"]);
    } finally {
      await $i18n.setLocale("en");
    }
  });

  it("renders unchanged", async () => {
    const container = await renderSuspended(SearchForm);

    expect(container.html()).toMatchInlineSnapshot(`
      "<div id="test-wrapper">
        <form class="flex flex-row md:ml-8 md:mr-auto w-full max-w-md">
          <div class="flex flex-col rounded-e-none w-full" type="text" placeholder="Search something..." value="">
            <div class="flex flex-col">
              <!--v-if-->
              <!--v-if-->
            </div><input id="v-0-0-0" class="focus:border focus:border-secondary focus:border-solid rounded bg-gray-50 p-2 text-tertiary text-sm outline-none text-color-slate-700 border border-transparent rounded-e-none w-full" type="text" placeholder="Search something..." value="">
          </div>
          <div class="flex flex-col rounded-s-none border-l border-l-gray-100" value="all">
            <div class="flex flex-col">
              <!--v-if-->
              <!--v-if-->
            </div><select id="v-0-0-1" class="focus:border focus:border-secondary focus:border-solid rounded text-tertiary bg-gray-50 p-2 text-sm outline-none text-color-slate-700 border border-transparent rounded-s-none border-l border-l-gray-100" value="all">
              <option value="all">All</option>
              <option value="products">Products</option>
              <option value="attributes">Attributes</option>
            </select>
          </div>
        </form>
      </div>"
    `);
  });
});
