/**
 * ESLint for the Next.js app.
 * The reconstruction lab is unpublished JavaScript and is left out of this check.
 */

import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // The plates are already compressed WebP files on a static export, so the site uses plain img tags.
      "@next/next/no-img-element": "off",
      // The published copy uses ordinary apostrophes and quotation marks. Escaping them would not change the look,
      // but this restructure keeps the original strings.
      "react/no-unescaped-entities": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "lab/**"]),
])

export default eslintConfig
