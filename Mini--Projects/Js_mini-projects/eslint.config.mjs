import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import globals from "globals";
import prettier from "eslint-config-prettier";

// Lints only the gallery itself (src/, vite.config.js); each mini project keeps its own rules.
export default defineConfig([
    {
        files: ["src/**/*.js"],
        extends: [js.configs.recommended],
        languageOptions: { ecmaVersion: "latest", sourceType: "module", globals: { ...globals.browser } },
        rules: {
            "no-unused-vars": ["warn", { varsIgnorePattern: "^_", argsIgnorePattern: "^_" }],
        },
    },
    {
        files: ["vite.config.js"],
        extends: [js.configs.recommended],
        languageOptions: { ecmaVersion: "latest", sourceType: "module", globals: { ...globals.node } },
    },
    prettier,
]);
