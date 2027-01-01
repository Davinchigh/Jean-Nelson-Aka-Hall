/**
 * Unit tests for content lookups and motion helpers.
 * These run in Node; they do not start the Next.js server.
 */

import { defineConfig } from "vitest/config"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  test: {
    environment: "node",
  },
  resolve: {
    alias: {
      "@": root,
    },
  },
})
