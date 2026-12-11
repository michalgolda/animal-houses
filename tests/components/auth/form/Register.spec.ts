import { vi, describe, it, expect, beforeEach } from "vitest";
import { renderSuspended, mockNuxtImport } from "@nuxt/test-utils/runtime";
import { screen, fireEvent, waitFor } from "@testing-library/vue";
import AuthFormRegister from "@@/components/auth/form/Register.vue";

const { auth } = vi.hoisted(() => ({ auth: { signUp: vi.fn() } }));

mockNuxtImport("useSupabaseClient", () => () => ({ auth }));

const fill = async (password: string, confirmation: string) => {
  await fireEvent.update(screen.getByLabelText("Email"), "jan@example.com");
  await fireEvent.update(screen.getByLabelText("Password"), password);
  await fireEvent.update(
    screen.getByLabelText("Confirm password"),
    confirmation,
  );
  await fireEvent.submit(
    screen.getByRole("button", { name: "Create account" }),
  );
};

describe("AuthFormRegister component", () => {
  beforeEach(() => {
    // A new user comes back with its email identity.
    auth.signUp.mockReset().mockResolvedValue({
      data: { user: { identities: [{ provider: "email" }] } },
      error: null,
    });
  });

  it("validates password length and confirmation", async () => {
    await renderSuspended(AuthFormRegister);

    await fill("abc", "abcd");

    expect(
      await screen.findByText("Password must have at least 6 characters"),
    ).toBeTruthy();
    expect(screen.getByText("Passwords do not match")).toBeTruthy();
    expect(auth.signUp).not.toHaveBeenCalled();
  });

  it("signs up and asks to confirm the email", async () => {
    await renderSuspended(AuthFormRegister);

    await fill("secret123", "secret123");

    await waitFor(() =>
      expect(auth.signUp).toHaveBeenCalledWith({
        email: "jan@example.com",
        password: "secret123",
        options: {
          emailRedirectTo: expect.stringMatching(/\/en\/confirm$/),
        },
      }),
    );
    expect(
      await screen.findByText(
        "Check your inbox to confirm your email address.",
      ),
    ).toBeTruthy();
  });

  it("reports an email that is already registered (e.g. via GitHub)", async () => {
    // Supabase hides taken emails: no error, a user with no identities.
    auth.signUp.mockResolvedValue({
      data: { user: { identities: [] } },
      error: null,
    });
    await renderSuspended(AuthFormRegister);

    await fill("secret123", "secret123");

    expect((await screen.findByRole("alert")).textContent?.trim()).toBe(
      "An account with this email already exists",
    );
    expect(
      screen.queryByText("Check your inbox to confirm your email address."),
    ).toBeNull();
  });
});
