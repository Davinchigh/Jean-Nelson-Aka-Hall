/**
 * Geometry for the laptop finale.
 * The live hero is a rectangle; the laptop screen is a tilted quad. This file maps one onto the other.
 */

/** A point in screen or plate pixels. */
export type Point = [number, number]

/**
 * CSS matrix3d that maps a width-by-height box at the origin onto a quad.
 * The quad order is top-left, top-right, bottom-right, bottom-left.
 */
export function quadMatrix(width: number, height: number, quad: Point[]) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = quad
  const dx1 = x1 - x2
  const dx2 = x3 - x2
  const dx3 = x0 - x1 + x2 - x3
  const dy1 = y1 - y2
  const dy2 = y3 - y2
  const dy3 = y0 - y1 + y2 - y3
  const den = dx1 * dy2 - dx2 * dy1
  const g = (dx3 * dy2 - dx2 * dy3) / den
  const h = (dx1 * dy3 - dx3 * dy1) / den
  const a = x1 - x0 + g * x1
  const b = x3 - x0 + h * x3
  const c = x0
  const d = y1 - y0 + g * y1
  const e = y3 - y0 + h * y3
  const f = y0
  const m = [a / width, d / width, 0, g / width, b / height, e / height, 0, h / height, 0, 0, 1, 0, c, f, 0, 1]
  return `matrix3d(${m.map((v) => +v.toFixed(9)).join(",")})`
}
