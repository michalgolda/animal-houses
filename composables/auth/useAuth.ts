import type { AuthError, Provider } from "@supabase/supabase-js";

export type OAuthProvider = Extract<Provider, "github">;

const KNOWN_ERROR_CODES = [
  "invalid_credentials",
  "email_not_confirmed",
  "user_already_exists",
  "otp_expired",
  "over_email_send_rate_limit",
  "weak_password",
  "same_password",
] as const;

export const useAuth = () => {
  const supabase = useSupabaseClient();
  const user = useSupabaseUser();
  const { t } = useI18n();
  const localePath = useLocalePath();
  const { siteUrl } = useRuntimeConfig().public;

  const loading = ref(false);
  const error = ref<string | null>(null);

  // Where Supabase sends the user back after an email link or OAuth.
  // Only called from click/submit handlers, so `window` is available.
  const absoluteUrl = (routeName: string) => {
    const origin = (siteUrl || window.location.origin).replace(/\/+$/, "");
    return `${origin}${localePath(routeName)}`;
  };

  const toMessage = (authError: AuthError) => {
    const code = authError.code as (typeof KNOWN_ERROR_CODES)[number];
    if (code && KNOWN_ERROR_CODES.includes(code)) {
      return t(`Auth.errors.${code}`);
    }
    return authError.message || t("Auth.errors.unknown");
  };

  // Runs a Supabase auth call, tracking loading/error state.
  // Returns true when the call succeeded.
  const run = async (
    call: () => Promise<{ error: AuthError | null }>,
  ): Promise<boolean> => {
    loading.value = true;
    error.value = null;
    try {
      const { error: authError } = await call();
      if (authError) {
        error.value = toMessage(authError);
        return false;
      }
      return true;
    } catch {
      error.value = t("Auth.errors.unknown");
      return false;
    } finally {
      loading.value = false;
    }
  };

  const signInWithPassword = (email: string, password: string) =>
    run(() => supabase.auth.signInWithPassword({ email, password }));

  const signUp = (email: string, password: string) =>
    run(async () => {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: absoluteUrl("confirm") },
      });
      // With email confirmation on, Supabase does not report a taken email
      // (e.g. one created by GitHub sign-in). It returns a stand-in
      // user with no identities and sends no email.
      if (!error && data.user?.identities?.length === 0) {
        return {
          error: { code: "user_already_exists", message: "" } as AuthError,
        };
      }
      return { error };
    });

  // Supabase sends the magic link through its OTP endpoint; the link
  // opens the confirm page, which completes the sign-in.
  const sendMagicLink = (email: string) =>
    run(() =>
      supabase.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: true,
          emailRedirectTo: absoluteUrl("confirm"),
        },
      }),
    );

  const signInWithProvider = (provider: OAuthProvider) =>
    run(() =>
      supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: absoluteUrl("confirm") },
      }),
    );

  const sendPasswordReset = (email: string) =>
    run(() =>
      supabase.auth.resetPasswordForEmail(email, {
        redirectTo: absoluteUrl("update-password"),
      }),
    );

  const updatePassword = (password: string) =>
    run(() => supabase.auth.updateUser({ password }));

  const signOut = () => run(() => supabase.auth.signOut());

  return {
    user,
    loading,
    error,
    signInWithPassword,
    signUp,
    sendMagicLink,
    signInWithProvider,
    sendPasswordReset,
    updatePassword,
    signOut,
  };
};
