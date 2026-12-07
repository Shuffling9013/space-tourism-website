import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import sort from "eslint-plugin-simple-import-sort";
import ts from "typescript-eslint";

export default defineConfig({
  files: ["**/*.{ts,tsx}"],
  extends: [js.configs.recommended, ts.configs.strict, ts.configs.stylistic],
  plugins: { "simple-import-sort": sort },
  rules: {
    "simple-import-sort/imports": "error",
    "simple-import-sort/exports": "error",
  },
});
