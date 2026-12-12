import { describe, it, expect, beforeEach } from "vitest";
import { useFilter } from "@@/composables/useFilter";

const product = (attributes: Record<string, string>): Product => ({
  id: "p1",
  name: "Kennel",
  description: "",
  price: 100,
  quantity: 1,
  attributes,
  createdAt: "2026-01-01",
});

describe("useFilter", () => {
  beforeEach(() => {
    useFilter().resetFilter();
  });

  it("starts with no filters and inactive state", () => {
    const { state } = useFilter();

    expect(state.value).toEqual({ filters: {}, isActive: false });
  });

  it("activates when a filter is set", () => {
    const { state, setFilter } = useFilter();

    setFilter("color", "Red");

    expect(state.value.filters).toEqual({ color: "Red" });
    expect(state.value.isActive).toBe(true);
  });

  it("overwrites the value of an existing filter", () => {
    const { state, setFilter } = useFilter();

    setFilter("color", "Red");
    setFilter("color", "Blue");

    expect(state.value.filters).toEqual({ color: "Blue" });
  });

  it("removes a filter set to an empty value and deactivates when none remain", () => {
    const { state, setFilter } = useFilter();

    setFilter("color", "Red");
    setFilter("size", "L");
    setFilter("color", "");

    expect(state.value.filters).toEqual({ size: "L" });
    expect(state.value.isActive).toBe(true);

    setFilter("size", "");

    expect(state.value.filters).toEqual({});
    expect(state.value.isActive).toBe(false);
  });

  it("clears all filters on reset", () => {
    const { state, setFilter, resetFilter } = useFilter();

    setFilter("color", "Red");
    resetFilter();

    expect(state.value).toEqual({ filters: {}, isActive: false });
  });

  it("shares state between calls", () => {
    useFilter().setFilter("color", "Red");

    expect(useFilter().state.value.filters).toEqual({ color: "Red" });
  });

  it("matches products that have every filtered attribute value", () => {
    const { setFilter, filterFunc } = useFilter();

    setFilter("color", "Red");
    setFilter("size", "L");

    expect(filterFunc(product({ color: "Red", size: "L" }))).toBe(true);
    expect(filterFunc(product({ color: "Red", size: "M" }))).toBe(false);
    expect(filterFunc(product({ color: "Red" }))).toBe(false);
  });

  it("matches every product when no filters are set", () => {
    const { filterFunc } = useFilter();

    expect(filterFunc(product({}))).toBe(true);
  });
});
