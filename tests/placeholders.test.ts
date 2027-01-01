/**
 * Placeholder detection should only treat square-bracket strings as unfinished.
 */

import { describe, expect, it } from "vitest"
import { isPlaceholder } from "@/lib/placeholders"

describe("isPlaceholder", () => {
  it("treats square-bracket values as placeholders", () => {
    expect(isPlaceholder("[CONTACT EMAIL]")).toBe(true)
  })

  it("leaves real values alone", () => {
    expect(isPlaceholder("Benedict Frimpong Boateng")).toBe(false)
  })
})
