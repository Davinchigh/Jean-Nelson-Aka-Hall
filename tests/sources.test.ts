/**
 * Citation numbers must stay stable, and every cite id used in content must exist.
 */

import { describe, expect, it } from "vitest"
import { cinemaStops, planPins } from "@/content/cinema"
import { faqs } from "@/content/faq"
import { timeline } from "@/content/hall"
import { homeFacts } from "@/content/home"
import { facilities, traditions } from "@/content/life"
import { mapFacts } from "@/content/map"
import { sources } from "@/content/sources"
import { stops } from "@/content/walk"
import { getSource, sourceNumber } from "@/lib/sources"

describe("sources", () => {
  it("numbers sources from 1 in list order", () => {
    expect(sourceNumber("cloth")).toBe(1)
    expect(sourceNumber("halls")).toBe(2)
    expect(getSource("cloth")?.title).toContain("Hall Cloth")
  })

  it("returns 0 for an unknown id", () => {
    expect(sourceNumber("missing")).toBe(0)
    expect(getSource("missing")).toBeUndefined()
  })

  it("has unique ids", () => {
    const ids = sources.map((source) => source.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe("citation ids", () => {
  const known = new Set(sources.map((source) => source.id))

  it("only cites sources that exist", () => {
    const used = [
      ...homeFacts.map((fact) => fact.cite),
      ...timeline.map((item) => item.cite),
      ...traditions.flatMap((item) => [item.cite, item.cite2].filter(Boolean) as string[]),
      ...facilities.flatMap((item) => item.cites),
      ...mapFacts.map((fact) => fact.cite),
      ...stops.flatMap((stop) => stop.cites),
      ...faqs.flatMap((item) => item.a.filter((part) => part.type === "cite").map((part) => part.id)),
    ]
    for (const id of used) {
      expect(known.has(id), `missing source ${id}`).toBe(true)
    }
  })

  it("keeps cinema pins numbered from 1", () => {
    expect(planPins.map((pin) => pin.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
    expect(cinemaStops).toHaveLength(5)
  })
})
