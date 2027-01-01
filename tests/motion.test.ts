/**
 * Motion helpers used by the home cinema.
 */

import { describe, expect, it } from "vitest"
import { quadMatrix } from "@/lib/cinema-geometry"
import { clamp, easeInOut, easeOut } from "@/lib/motion"

describe("clamp", () => {
  it("keeps values inside the default 0..1 range", () => {
    expect(clamp(-1)).toBe(0)
    expect(clamp(0.4)).toBe(0.4)
    expect(clamp(2)).toBe(1)
  })

  it("accepts a custom range", () => {
    expect(clamp(3, -0.2, 1.2)).toBe(1.2)
  })
})

describe("easing", () => {
  it("starts and ends at the edges", () => {
    expect(easeInOut(0)).toBe(0)
    expect(easeInOut(1)).toBe(1)
    expect(easeOut(0)).toBe(0)
    expect(easeOut(1)).toBe(1)
  })
})

describe("quadMatrix", () => {
  it("returns a CSS matrix3d string", () => {
    const matrix = quadMatrix(100, 50, [
      [0, 0],
      [100, 0],
      [100, 50],
      [0, 50],
    ])
    expect(matrix.startsWith("matrix3d(")).toBe(true)
  })
})
