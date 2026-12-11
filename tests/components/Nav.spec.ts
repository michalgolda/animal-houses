import { describe, it, expect } from "vitest";
import { renderSuspended } from "@nuxt/test-utils/runtime";
import Nav from "@@/components/Nav.vue";

describe("Nav component", () => {
  it("shows current values in select inputs after load", async () => {
    const container = await renderSuspended(Nav);

    const selects = Array.from(
      container.container.querySelectorAll("select"),
    ) as HTMLSelectElement[];

    expect(selects.map((select) => select.value)).toEqual(["all", "PLN", "en"]);
  });

  it("renders unchanged", async () => {
    const container = await renderSuspended(Nav);

    expect(container.html()).toMatchInlineSnapshot(`
      "<div id="test-wrapper">
        <nav class="flex px-8 py-4 bg-white items-center w-full flex-col gap-y-4 md:flex-row"><img src="/logo.svg" alt="logo">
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
          <div class="flex flex-col ml-4" value="PLN">
            <div class="flex flex-col">
              <!--v-if-->
              <!--v-if-->
            </div><select id="v-0-0-2" class="focus:border focus:border-secondary focus:border-solid rounded text-tertiary bg-gray-50 p-2 text-sm outline-none text-color-slate-700 border border-transparent ml-4" value="PLN">
              <option value="PLN">PLN</option>
              <option value="EUR">EUR</option>
              <option value="USD">USD</option>
            </select>
          </div>
          <div class="flex flex-col ml-4" value="en">
            <div class="flex flex-col">
              <!--v-if-->
              <!--v-if-->
            </div><select id="v-0-0-3" class="focus:border focus:border-secondary focus:border-solid rounded text-tertiary bg-gray-50 p-2 text-sm outline-none text-color-slate-700 border border-transparent ml-4" value="en">
              <option value="en">EN</option>
              <option value="pl">PL</option>
            </select>
          </div>
          <div class="flex items-center gap-x-2 ml-4"><a href="/en/login" class="font-semibold rounded px-8 py-2 text-sm bg-primary hover:bg-primary/90 text-white whitespace-nowrap">Sign in</a></div>
        </nav>
      </div>"
    `);
  });
});
