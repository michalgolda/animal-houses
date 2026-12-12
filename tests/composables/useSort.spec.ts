import { describe, it, expect, beforeEach } from "vitest";
import { useSort, SortType } from "@@/composables/useSort";

type Item = { value: number; createdAt: string };

const items = (): Item[] => [
  { value: 2, createdAt: "2026-03-10" },
  { value: 3, createdAt: "2025-12-01" },
  { value: 1, createdAt: "2026-03-02" },
  { value: 2, createdAt: "2026-01-15" },
];

describe("useSort", () => {
  beforeEach(() => {
    const { state } = useSort("test");
    state.value = { attributeKey: null, isActive: false, type: SortType.asc };
  });

  it("starts inactive with ascending order", () => {
    const { state } = useSort("test");

    expect(state.value).toEqual({
      attributeKey: null,
      isActive: false,
      type: SortType.asc,
    });
  });

  it("keeps separate state per name", () => {
    useSort("test").toggle("price");

    expect(useSort("test").state.value.isActive).toBe(true);
    expect(useSort("other").state.value.isActive).toBe(false);
  });

  it("activates, sets the key and flips the order on toggle", () => {
    const { state, toggle } = useSort("test");

    toggle("price");

    expect(state.value).toEqual({
      attributeKey: "price",
      isActive: true,
      type: SortType.desc,
    });

    toggle("price");

    expect(state.value.type).toBe(SortType.asc);

    toggle("name");

    expect(state.value.attributeKey).toBe("name");
    expect(state.value.type).toBe(SortType.desc);
  });

  it("sorts ascending and descending with a compare function from the factory", () => {
    const { state, compareFuncFactory } = useSort("test");
    const compare = compareFuncFactory<Item>((item) => item.value);

    expect(
      items()
        .sort(compare)
        .map((i) => i.value),
    ).toEqual([1, 2, 2, 3]);

    state.value.type = SortType.desc;

    expect(
      items()
        .sort(compare)
        .map((i) => i.value),
    ).toEqual([3, 2, 2, 1]);
  });

  it("returns 0 for equal values", () => {
    const { compareFuncFactory } = useSort("test");
    const compare = compareFuncFactory<Item>((item) => item.value);

    expect(compare(items()[0], items()[3])).toBe(0);
  });

  it("compares YYYY-MM-DD date strings chronologically", () => {
    const { state, compareDateStringFunc } = useSort("test");

    expect(
      items()
        .sort(compareDateStringFunc)
        .map((i) => i.createdAt),
    ).toEqual(["2025-12-01", "2026-01-15", "2026-03-02", "2026-03-10"]);

    state.value.type = SortType.desc;

    expect(
      items()
        .sort(compareDateStringFunc)
        .map((i) => i.createdAt),
    ).toEqual(["2026-03-10", "2026-03-02", "2026-01-15", "2025-12-01"]);
  });
});
