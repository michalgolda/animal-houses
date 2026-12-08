import withNuxt from "./.nuxt/eslint.config.mjs";
import eslintPluginprettierRecommanded from "eslint-plugin-prettier/recommended";

export default withNuxt(
  {
    rules: {
      "vue/multi-word-component-names": "off",
      "vue/no-multiple-template-root": "off",
      "vue/valid-template-root": "off",
    },
  },
  eslintPluginprettierRecommanded,
);
