import { vi, describe, it, expect, beforeEach } from "vitest";
import { renderSuspended, mockNuxtImport } from "@nuxt/test-utils/runtime";
import { screen, fireEvent, waitFor } from "@testing-library/vue";
import AuthFormUpdatePassword from "@@/components/auth/form/UpdatePassword.vue";

const { auth, user } = await vi.hoisted(async () => {
  const { ref } = await import("vue");
  return {
    auth: { updateUser: vi.fn(), signOut: vi.fn() },
    user: ref<Record<string, unknown> | null>(null),
  };
});

mockNuxtImport("useSupabaseClient", () => () => ({ auth }));
mockNuxtImport("useSupabaseUser", () => () => user);

describe("AuthFormUpdatePassword component", () => {
  beforeEach(() => {
    auth.updateUser.mockReset().mockResolvedValue({ error: null });
    auth.signOut.mockReset().mockImplementation(async () => {
      user.value = null;
      return { error: null };
    });
    user.value = null;
  });

  it("asks for a new link when there is no session", async () => {
    await renderSuspended(AuthFormUpdatePassword);

    expect(
      screen.getByText("This reset link is invalid or has expired."),
    ).toBeTruthy();
    expect(
      screen
        .getByRole("link", { name: "Request a new link" })
        .getAttribute("href"),
    ).toBe("/en/forgot-password");
  });

  it("updates the password, signs out and links to the login page", async () => {
    user.value = { email: "jan@example.com" };
    await renderSuspended(AuthFormUpdatePassword);

    await fireEvent.update(screen.getByLabelText("New password"), "newpass1");
    await fireEvent.update(
      screen.getByLabelText("Confirm password"),
      "newpass1",
    );
    await fireEvent.submit(
      screen.getByRole("button", { name: "Update password" }),
    );

    await waitFor(() =>
      expect(auth.updateUser).toHaveBeenCalledWith({ password: "newpass1" }),
    );
    await waitFor(() => expect(auth.signOut).toHaveBeenCalled());
    expect(
      await screen.findByText("Your password has been updated."),
    ).toBeTruthy();
    expect(
      screen
        .getByRole("link", { name: "Sign in with your new password" })
        .getAttribute("href"),
    ).toBe("/en/login");
    expect(
      screen.queryByText("This reset link is invalid or has expired."),
    ).toBeNull();
  });
});
