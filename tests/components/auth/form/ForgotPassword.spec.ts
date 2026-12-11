import { vi, describe, it, expect } from "vitest";
import { renderSuspended, mockNuxtImport } from "@nuxt/test-utils/runtime";
import { screen, fireEvent, waitFor } from "@testing-library/vue";
import AuthFormForgotPassword from "@@/components/auth/form/ForgotPassword.vue";

const { auth } = vi.hoisted(() => ({
  auth: { resetPasswordForEmail: vi.fn().mockResolvedValue({ error: null }) },
}));

mockNuxtImport("useSupabaseClient", () => () => ({ auth }));

describe("AuthFormForgotPassword component", () => {
  it("sends a reset link pointing at the update-password page", async () => {
    await renderSuspended(AuthFormForgotPassword);

    await fireEvent.update(screen.getByLabelText("Email"), "jan@example.com");
    await fireEvent.submit(
      screen.getByRole("button", { name: "Send reset link" }),
    );

    await waitFor(() =>
      expect(auth.resetPasswordForEmail).toHaveBeenCalledWith(
        "jan@example.com",
        { redirectTo: expect.stringMatching(/\/en\/update-password$/) },
      ),
    );
    expect(await screen.findByRole("status")).toBeTruthy();
  });
});
