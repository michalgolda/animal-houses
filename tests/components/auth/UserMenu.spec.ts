import { vi, describe, it, expect, beforeEach } from "vitest";
import { renderSuspended, mockNuxtImport } from "@nuxt/test-utils/runtime";
import { screen, fireEvent, waitFor } from "@testing-library/vue";
import AuthUserMenu from "@@/components/auth/UserMenu.vue";

const { auth, user } = await vi.hoisted(async () => {
  const { ref } = await import("vue");
  return {
    auth: { signOut: vi.fn() },
    user: ref<Record<string, unknown> | null>(null),
  };
});

mockNuxtImport("useSupabaseClient", () => () => ({ auth }));
mockNuxtImport("useSupabaseUser", () => () => user);

describe("AuthUserMenu component", () => {
  beforeEach(() => {
    auth.signOut.mockReset().mockResolvedValue({ error: null });
    user.value = null;
  });

  it("links to the login page when signed out", async () => {
    await renderSuspended(AuthUserMenu);

    expect(
      screen.getByRole("link", { name: "Sign in" }).getAttribute("href"),
    ).toBe("/en/login");
    expect(screen.queryByRole("button", { name: "Sign out" })).toBeNull();
  });

  it("shows only the email, even for an OAuth user with a name and avatar", async () => {
    user.value = {
      email: "jan@example.com",
      user_metadata: {
        full_name: "Jan Kowalski",
        avatar_url: "https://example.com/avatar.png",
      },
    };
    const { container } = await renderSuspended(AuthUserMenu);

    expect(screen.getByText("jan@example.com")).toBeTruthy();
    expect(screen.queryByText("Jan Kowalski")).toBeNull();
    expect(container.querySelector("img")).toBeNull();
  });

  it("signs out", async () => {
    user.value = { email: "jan@example.com" };
    await renderSuspended(AuthUserMenu);

    await fireEvent.click(screen.getByRole("button", { name: "Sign out" }));

    await waitFor(() => expect(auth.signOut).toHaveBeenCalled());
  });
});
