import { defineNuxtConfig } from "nuxt/config";
import tailwindcss from "@tailwindcss/vite";
import { defaultLocale } from "yup";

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
  ],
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
