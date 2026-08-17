import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals"),
  // next/core-web-vitals no incluye no-undef: sin esto, una variable
  // inexistente pasa el lint y revienta en runtime.
  // El `files` además hace que ESLint 9 procese los .jsx: sin nombrarlos,
  // ningún bloque los matchea y quedaban sin lintear.
  {
    files: ["**/*.{js,mjs,jsx}"],
    rules: { "no-undef": "error" },
  },
];

export default eslintConfig;