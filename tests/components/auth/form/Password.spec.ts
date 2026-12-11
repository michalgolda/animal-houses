import { vi, describe, it, expect, beforeEach } from "vitest";
import { renderSuspended, mockNuxtImport } from "@nuxt/test-utils/runtime";
import { screen, fireEvent, waitFor } from "@testing-library/vue";
import AuthFormPassword from "@@/components/auth/form/Password.vue";

const { auth, navigateToMock } = vi.hoisted(() => ({
  auth: { signInWithPassword: vi.fn() },
  navigateToMock: vi.fn(),
}));

mockNuxtImport("useSupabaseClient", () => () => ({ auth }));
mockNuxtImport("navigateTo", () => navigateToMock);

const fillAndSubmit = async (email: string, password: string) => {
  await fireEvent.update(screen.getByLabelText("Email"), email);
  await fireEvent.update(screen.getByLabelText("Password"), password);
  await fireEvent.submit(screen.getByRole("button", { name: "Sign in" }));
};

describe("AuthFormPassword component", () => {
  beforeEach(() => {
    auth.signInWithPassword.mockReset();
    navigateToMock.mockReset();
  });

  it("shows validation errors and does not call Supabase", async () => {
    await renderSuspended(AuthFormPassword);

    await fillAndSubmit("not-an-email", "");

    expect(await screen.findByText("Enter a valid email address")).toBeTruthy();
    expect(screen.getByText("This field is required")).toBeTruthy();
    expect(auth.signInWithPassword).not.toHaveBeenCalled();
  });

  it("signs in and redirects to products", async () => {
    auth.signInWithPassword.mockResolvedValue({ error: null });
    await renderSuspended(AuthFormPassword);

    await fillAndSubmit("jan@example.com", "secret123");

    await waitFor(() =>
      expect(auth.signInWithPassword).toHaveBeenCalledWith({
        email: "jan@example.com",
        password: "secret123",
      }),
    );
    await waitFor(() =>
      expect(navigateToMock).toHaveBeenCalledWith("/en/products"),
    );
  });

  it("shows a translated error for invalid credentials", async () => {
    auth.signInWithPassword.mockResolvedValue({
      error: {
        code: "invalid_credentials",
        message: "Invalid login credentials",
      },
    });
    await renderSuspended(AuthFormPassword);

    await fillAndSubmit("jan@example.com", "wrong-password");

    expect((await screen.findByRole("alert")).textContent?.trim()).toBe(
      "Invalid email or password",
    );
    expect(navigateToMock).not.toHaveBeenCalled();
  });
});
