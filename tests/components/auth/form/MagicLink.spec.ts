import { vi, describe, it, expect, beforeEach } from "vitest";
import { renderSuspended, mockNuxtImport } from "@nuxt/test-utils/runtime";
import { screen, fireEvent, waitFor } from "@testing-library/vue";
import AuthFormMagicLink from "@@/components/auth/form/MagicLink.vue";

const { auth } = vi.hoisted(() => ({ auth: { signInWithOtp: vi.fn() } }));

mockNuxtImport("useSupabaseClient", () => () => ({ auth }));

const send = async (email: string) => {
  await fireEvent.update(screen.getByLabelText("Email"), email);
  await fireEvent.submit(
    screen.getByRole("button", { name: "Send magic link" }),
  );
};

describe("AuthFormMagicLink component", () => {
  beforeEach(() => {
    auth.signInWithOtp.mockReset().mockResolvedValue({ error: null });
  });

  it("has no code input", async () => {
    await renderSuspended(AuthFormMagicLink);

    expect(screen.queryByLabelText("Code")).toBeNull();
  });

  it("validates the email", async () => {
    await renderSuspended(AuthFormMagicLink);

    await send("not-an-email");

    expect(await screen.findByText("Enter a valid email address")).toBeTruthy();
    expect(auth.signInWithOtp).not.toHaveBeenCalled();
  });

  it("sends a magic link and lets the user change the email", async () => {
    await renderSuspended(AuthFormMagicLink);

    await send("jan@example.com");

    await waitFor(() =>
      expect(auth.signInWithOtp).toHaveBeenCalledWith({
        email: "jan@example.com",
        options: {
          shouldCreateUser: true,
          emailRedirectTo: expect.stringMatching(/\/en\/confirm$/),
        },
      }),
    );
    expect(
      await screen.findByText(
        "The magic link has been successfully sent to the provided email address.",
      ),
    ).toBeTruthy();
    expect(screen.queryByLabelText("Email")).toBeNull();

    await fireEvent.click(
      screen.getByRole("button", { name: "Use a different email" }),
    );

    expect(await screen.findByLabelText("Email")).toBeTruthy();
  });

  it("keeps the form and shows the error when sending fails", async () => {
    auth.signInWithOtp.mockResolvedValue({
      error: { code: "over_email_send_rate_limit", message: "rate limit" },
    });
    await renderSuspended(AuthFormMagicLink);

    await send("jan@example.com");

    expect((await screen.findByRole("alert")).textContent?.trim()).toBe(
      "Too many emails sent. Try again later",
    );
    expect(screen.getByLabelText("Email")).toBeTruthy();
  });
});
