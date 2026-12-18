import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // transitions.dev runtime, vendored unchanged (src/vendor/transitions/README.md)
    "src/vendor/**",
    // the product studio: a CommonJS CLI with its own Jest suite (product-studio/package.json)
    "product-studio/**",
    // this repo's own studio: its bad-work samples break the rules on purpose
    "studio/rules/**",
  ]),
]);

export default eslintConfig;
