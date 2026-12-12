import { describe, it, expect, afterEach } from "vitest";
import { effectScope, nextTick, ref, type EffectScope } from "vue";
import { useDataHandler } from "@@/composables/useDataHandler";

type Item = { id: string; value: number; createdAt: string };

const source = (): Item[] => [
  { id: "a", value: 2, createdAt: "2026-03-10" },
  { id: "b", value: 3, createdAt: "2025-12-01" },
  { id: "c", value: 1, createdAt: "2026-03-02" },
];

const byValue = (a: Item, b: Item) => a.value - b.value;
const byDate = (a: Item, b: Item) => a.createdAt.localeCompare(b.createdAt);

let scope: EffectScope;

const setup = (withFilter = true) => {
  const dataSource = ref(source());
  const searchResults = ref<Item[]>([]);
  const filterState = ref({ isActive: false });
  const sortState = ref<{ attributeKey: string | null }>({
    attributeKey: null,
  });
  const filterFunc = (item: Item) => item.value > 1;

  scope = effectScope();
  const { data } = scope.run(() =>
    useDataHandler<Item>(
      dataSource,
      searchResults,
      withFilter ? filterState : undefined,
      filterFunc,
      sortState,
      byValue,
      byDate,
    ),
  )!;

  return { data, dataSource, searchResults, filterState, sortState };
};

const ids = (items: Item[]) => items.map((item) => item.id);

describe("useDataHandler", () => {
  afterEach(() => {
    scope.stop();
  });

  it("starts with a copy of the data source", () => {
    const { data, dataSource } = setup();

    expect(data.value).toEqual(dataSource.value);
    expect(data.value).not.toBe(dataSource.value);
  });

  it("sorts with the compare function when the sort state changes", async () => {
    const { data, sortState } = setup();

    sortState.value.attributeKey = "value";
    await nextTick();

    expect(ids(data.value)).toEqual(["c", "a", "b"]);
  });

  it("sorts with the date compare function for the createdAt key", async () => {
    const { data, sortState } = setup();

    sortState.value.attributeKey = "createdAt";
    await nextTick();

    expect(ids(data.value)).toEqual(["b", "c", "a"]);
  });

  it("shows search results instead of the data source when there are any", async () => {
    const { data, searchResults } = setup();

    searchResults.value = [source()[1]];
    await nextTick();

    expect(ids(data.value)).toEqual(["b"]);

    searchResults.value = [];
    await nextTick();

    expect(ids(data.value)).toEqual(["a", "b", "c"]);
  });

  it("applies the filter function only while the filter is active", async () => {
    const { data, filterState } = setup();

    filterState.value.isActive = true;
    await nextTick();

    expect(ids(data.value)).toEqual(["a", "b"]);

    filterState.value.isActive = false;
    await nextTick();

    expect(ids(data.value)).toEqual(["a", "b", "c"]);
  });

  it("filters search results too", async () => {
    const { data, searchResults, filterState } = setup();

    searchResults.value = [source()[1], source()[2]];
    filterState.value.isActive = true;
    await nextTick();

    expect(ids(data.value)).toEqual(["b"]);
  });

  it("follows changes to the data source", async () => {
    const { data, dataSource } = setup();

    dataSource.value.push({ id: "d", value: 4, createdAt: "2026-04-01" });
    await nextTick();

    expect(ids(data.value)).toEqual(["a", "b", "c", "d"]);
  });

  it("works without a filter state", async () => {
    const { data, searchResults } = setup(false);

    searchResults.value = [source()[2]];
    await nextTick();

    expect(ids(data.value)).toEqual(["c"]);
  });
});
