import { defineNuxtConfig } from "nuxt/config";
import tailwindcss from "@tailwindcss/vite";

// On Vercel preview and development deployments every build has its own
// host (VERCEL_URL, without protocol), so use it for auth redirect links.
// Production sets NUXT_PUBLIC_SITE_URL instead; locally both are unset.
const { VERCEL_ENV, VERCEL_URL } = process.env;
const vercelUrl =
  VERCEL_URL && (VERCEL_ENV === "preview" || VERCEL_ENV === "development")
    ? `${VERCEL_URL.startsWith("localhost") ? "http" : "https"}://${VERCEL_URL}`
    : "";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2026-12-03",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  router: {
    options: {
      linkActiveClass: "bg-secondary/90",
    },
  },
  imports: {
    dirs: ["composables/**"],
  },
  modules: [
    "@nuxt/test-utils/module",
    "@nuxt/eslint",
    "@nuxt/devtools",
    "@nuxtjs/i18n",
    "@nuxtjs/supabase",
  ],
  runtimeConfig: {
    public: {
      // Origin used in auth redirect links. NUXT_PUBLIC_SITE_URL overrides
      // it at runtime; empty = the browser's current origin.
      siteUrl: vercelUrl,
    },
  },
  supabase: {
    redirect: false,
    types: false,
  },
  i18n: {
    strategy: "prefix",
    defaultLocale: "pl",
    locales: [
      { code: "en", name: "English", file: "en.json" },
      { code: "pl", name: "Polish", file: "pl.json" },
    ],
  },
  vite: {
    plugins: [tailwindcss()],
  },
  eslint: {
    config: {
      stylistic: false,
    },
  },
});
