import { describe, expect, it } from "vitest";
import { renderSuspended } from "@nuxt/test-utils/runtime";
import Menu from "@@/components/menu/index.vue";

describe("Menu component", () => {
  it("links to locale-prefixed pages", async () => {
    const container = await renderSuspended(Menu);

    const hrefs = Array.from(container.container.querySelectorAll("a")).map(
      (link) => link.getAttribute("href"),
    );

    expect(hrefs).toEqual(["/en/products", "/en/attributes"]);
  });

  it("renders unchanged", async () => {
    const container = await renderSuspended(Menu);

    expect(container.html()).toMatchInlineSnapshot(`
      "<div id="test-wrapper">
        <div class="columns-2 gap-0"><a href="/en/products" class="flex items-center gap-x-2 px-8 py-4 text-left bg-secondary hover:bg-secondary/90 cursor-pointer w-full"><img src="/products.svg" alt="Products" width="42" height="42"><span class="text-lg text-white">Products</span></a><a href="/en/attributes" class="flex items-center gap-x-2 px-8 py-4 text-left bg-secondary hover:bg-secondary/90 cursor-pointer w-full"><img src="/attributes.svg" alt="Attributes" width="42" height="42"><span class="text-lg text-white">Attributes</span></a></div>
      </div>"
    `);
  });
});
