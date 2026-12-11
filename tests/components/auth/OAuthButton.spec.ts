import { vi, describe, it, expect, beforeEach } from "vitest";
import { renderSuspended, mockNuxtImport } from "@nuxt/test-utils/runtime";
import { screen, fireEvent, waitFor } from "@testing-library/vue";
import AuthOAuthButton from "@@/components/auth/OAuthButton.vue";

const { auth } = vi.hoisted(() => ({ auth: { signInWithOAuth: vi.fn() } }));

mockNuxtImport("useSupabaseClient", () => () => ({ auth }));

const props = { provider: "github", name: "GitHub", iconSrc: "/github.svg" };

describe("AuthOAuthButton component", () => {
  beforeEach(() => {
    auth.signInWithOAuth.mockReset().mockResolvedValue({ error: null });
  });

  it("renders the provider name and icon", async () => {
    const { container } = await renderSuspended(AuthOAuthButton, { props });

    expect(
      screen.getByRole("button", { name: "Continue with GitHub" }),
    ).toBeTruthy();
    expect(container.querySelector("img")?.getAttribute("src")).toBe(
      "/github.svg",
    );
  });

  it("signs in with the given provider", async () => {
    await renderSuspended(AuthOAuthButton, { props });

    await fireEvent.click(
      screen.getByRole("button", { name: "Continue with GitHub" }),
    );

    await waitFor(() =>
      expect(auth.signInWithOAuth).toHaveBeenCalledWith({
        provider: "github",
        options: { redirectTo: expect.stringMatching(/\/en\/confirm$/) },
      }),
    );
  });

  it("redirects to the browser origin when no site URL is set", async () => {
    await renderSuspended(AuthOAuthButton, { props });

    await fireEvent.click(
      screen.getByRole("button", { name: "Continue with GitHub" }),
    );

    await waitFor(() =>
      expect(auth.signInWithOAuth).toHaveBeenCalledWith({
        provider: "github",
        options: { redirectTo: `${window.location.origin}/en/confirm` },
      }),
    );
  });

  it("redirects to NUXT_PUBLIC_SITE_URL when it is set", async () => {
    const config = useRuntimeConfig().public;
    config.siteUrl = "https://animal-houses.example.com/";
    try {
      await renderSuspended(AuthOAuthButton, { props });

      await fireEvent.click(
        screen.getByRole("button", { name: "Continue with GitHub" }),
      );

      await waitFor(() =>
        expect(auth.signInWithOAuth).toHaveBeenCalledWith({
          provider: "github",
          options: {
            redirectTo: "https://animal-houses.example.com/en/confirm",
          },
        }),
      );
    } finally {
      config.siteUrl = "";
    }
  });

  it("shows the provider error", async () => {
    auth.signInWithOAuth.mockResolvedValue({
      error: { message: "Unsupported provider: provider is not enabled" },
    });
    await renderSuspended(AuthOAuthButton, { props });

    await fireEvent.click(
      screen.getByRole("button", { name: "Continue with GitHub" }),
    );

    expect((await screen.findByRole("alert")).textContent?.trim()).toBe(
      "Unsupported provider: provider is not enabled",
    );
  });
});
