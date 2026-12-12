import {
  vi,
  type MockInstance,
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
} from "vitest";
import { effectScope, nextTick, type EffectScope } from "vue";
import { useSearch } from "@@/composables/useSearch";

const products: Product[] = [
  {
    id: "p1",
    name: "Wooden kennel",
    description: "A warm house for dogs",
    price: 100,
    quantity: 2,
    attributes: { color: "Brown" },
    createdAt: "2026-01-01",
  },
  {
    id: "p2",
    name: "Bird aviary",
    description: "Spacious cage",
    price: 300,
    quantity: 1,
    attributes: { color: "White" },
    createdAt: "2026-01-02",
  },
];

const attributes: ProductAttribute[] = [
  {
    id: "a1",
    name: "Material",
    type: "select",
    values: ["Wood", "Metal"] as ProductAttributeValue[],
    createdAt: "2026-01-01",
  },
];

let scope: EffectScope;
let pushMock: MockInstance;

const setup = () => {
  scope = effectScope();
  return scope.run(() => useSearch())!;
};

const search = async (
  search: ReturnType<typeof useSearch>,
  phrase: string,
  range: SearchRange,
) => {
  search.state.value.phrase = phrase;
  search.state.value.range = range;
  search.state.value.isActive = true;
  await nextTick();
};

describe("useSearch", () => {
  beforeEach(() => {
    useProductStorage().entities.value = [...products];
    useAttributeStorage().entities.value = [...attributes];
    pushMock = vi.spyOn(useRouter(), "push").mockResolvedValue(undefined);
  });

  afterEach(() => {
    pushMock.mockRestore();
    scope.stop();
    const { state, reset } = useSearch();
    reset();
    state.value.range = "all";
  });

  it("starts with an empty, inactive state", () => {
    const { state, productResults, attributeResults } = setup();

    expect(state.value).toEqual({ phrase: "", isActive: false, range: "all" });
    expect(productResults.value).toEqual([]);
    expect(attributeResults.value).toEqual([]);
  });

  it("does not search while inactive", async () => {
    const searchApi = setup();

    searchApi.state.value.phrase = "kennel";
    await nextTick();

    expect(searchApi.productResults.value).toEqual([]);
    expect(pushMock).not.toHaveBeenCalled();
  });

  it("searches products and attributes and opens the search page for the all range", async () => {
    const searchApi = setup();

    await search(searchApi, "Wood", "all");

    expect(searchApi.productResults.value.map((p) => p.id)).toContain("p1");
    expect(searchApi.attributeResults.value.map((a) => a.id)).toEqual(["a1"]);
    expect(pushMock).toHaveBeenCalledWith("/en/search");
  });

  it("searches only products and opens the products page for the products range", async () => {
    const searchApi = setup();

    await search(searchApi, "aviary", "products");

    expect(searchApi.productResults.value[0]?.id).toBe("p2");
    expect(searchApi.attributeResults.value).toEqual([]);
    expect(pushMock).toHaveBeenCalledWith("/en/products");
  });

  it("searches only attributes and opens the attributes page for the attributes range", async () => {
    const searchApi = setup();

    await search(searchApi, "Metal", "attributes");

    expect(searchApi.attributeResults.value.map((a) => a.id)).toEqual(["a1"]);
    expect(searchApi.productResults.value).toEqual([]);
    expect(pushMock).toHaveBeenCalledWith("/en/attributes");
  });

  it("matches products by attribute values", async () => {
    const searchApi = setup();

    await search(searchApi, "White", "products");

    expect(searchApi.productResults.value[0]?.id).toBe("p2");
  });

  it("resets results and state when the phrase is cleared", async () => {
    const searchApi = setup();

    await search(searchApi, "Wood", "all");
    searchApi.state.value.phrase = "";
    await nextTick();

    expect(searchApi.state.value.isActive).toBe(false);
    expect(searchApi.productResults.value).toEqual([]);
    expect(searchApi.attributeResults.value).toEqual([]);
  });

  it("clears results and deactivates on reset", async () => {
    const searchApi = setup();

    await search(searchApi, "Wood", "all");
    searchApi.reset();

    expect(searchApi.state.value).toMatchObject({
      phrase: "",
      isActive: false,
    });
    expect(searchApi.productResults.value).toEqual([]);
    expect(searchApi.attributeResults.value).toEqual([]);
  });
});
