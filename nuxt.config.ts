import { defineNuxtConfig } from "nuxt/config";
import tailwindcss from "@tailwindcss/vite";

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
  modules: ["@nuxt/test-utils/module", "@nuxt/eslint", "@nuxt/devtools"],
  vite: {
      plugins: [
        tailwindcss()
    ]
    },
    eslint: {
        config: {
          stylistic: false
      }
  }
});
