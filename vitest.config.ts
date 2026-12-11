import { defineVitestConfig } from "@nuxt/test-utils/config";

// The Supabase client plugin needs a URL and key to start. Nuxt is
// built here, in the config process, so set dummy values before it loads.
process.env.NUXT_PUBLIC_SUPABASE_URL ??= "http://localhost:54321";
process.env.NUXT_PUBLIC_SUPABASE_KEY ??= "test-publishable-key";

export default defineVitestConfig({
  test: {
    environment: "nuxt",
  },
});
