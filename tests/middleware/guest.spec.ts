import { vi, describe, it, expect, beforeEach } from "vitest";
import { mockNuxtImport } from "@nuxt/test-utils/runtime";
import type { RouteLocationNormalized } from "vue-router";
import guest from "@@/middleware/guest";

const { user, navigateToMock } = await vi.hoisted(async () => {
  const { ref } = await import("vue");
  return {
    user: ref<Record<string, unknown> | null>(null),
    navigateToMock: vi.fn(),
  };
});

mockNuxtImport("useSupabaseUser", () => () => user);
mockNuxtImport("navigateTo", () => navigateToMock);

const route = {} as RouteLocationNormalized;

describe("guest middleware", () => {
  beforeEach(() => {
    user.value = null;
    navigateToMock.mockReset();
  });

  it("lets signed-out users through", async () => {
    await guest(route, route);

    expect(navigateToMock).not.toHaveBeenCalled();
  });

  it("redirects signed-in users to the index page", async () => {
    user.value = { email: "jan@example.com" };

    await guest(route, route);

    expect(navigateToMock).toHaveBeenCalledWith("/en");
  });
});
