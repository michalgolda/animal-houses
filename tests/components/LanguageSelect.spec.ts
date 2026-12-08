import { vi, describe, it, expect } from "vitest";
import { ref } from "vue";
import { renderSuspended, mockNuxtImport } from "@nuxt/test-utils/runtime";
import { screen, fireEvent } from "@testing-library/vue";
import LanguageSelect from "@@/components/LanguageSelect.vue";

const { setLocale } = vi.hoisted(() => ({ setLocale: vi.fn() }));

mockNuxtImport("useI18n", () =>
  vi.fn().mockImplementation(() => ({
    locale: ref("en"),
    locales: ref([
      { code: "en", name: "English" },
      { code: "pl", name: "Polish" },
    ]),
    setLocale,
  })),
);

describe("LanguageSelect component", () => {
  it("renders available languages with current one selected", async () => {
    await renderSuspended(LanguageSelect);

    const options = screen.getAllByRole("option") as HTMLOptionElement[];

    expect(options.map((option) => option.textContent?.trim())).toEqual([
      "EN",
      "PL",
    ]);
    expect(options[0].selected).toBe(true);
    expect((screen.getByRole("combobox") as HTMLSelectElement).value).toBe(
      "en",
    );
  });

  it("changes locale on select change", async () => {
    await renderSuspended(LanguageSelect);

    const select = screen.getByRole("combobox") as HTMLSelectElement;
    select.value = "pl";
    await fireEvent.change(select);

    expect(setLocale).toHaveBeenCalledWith("pl");
  });

  it("renders unchanged", async () => {
    const container = await renderSuspended(LanguageSelect);

    expect(container.html()).toMatchInlineSnapshot(`
      "<div id="test-wrapper">
        <div class="flex flex-col" value="en">
          <div class="flex flex-col">
            <!--v-if-->
            <!--v-if-->
          </div><select id="v-0-0-0" class="focus:border focus:border-secondary focus:border-solid rounded text-tertiary bg-gray-50 p-2 text-sm outline-none text-color-slate-700 border border-transparent" value="en">
            <option value="en">EN</option>
            <option value="pl">PL</option>
          </select>
        </div>
      </div>"
    `);
  });
});
