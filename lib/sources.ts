/**
 * Lookups over the numbered source list.
 * Citation marks and the Sources page both need the same index, so the numbering lives here.
 */

import { sources, type Source } from "@/content/sources"

/**
 * Find a source by its short id.
 * Returns undefined when a citation points at an id that is not in the list.
 */
export function getSource(id: string): Source | undefined {
  return sources.find((source) => source.id === id)
}

/**
 * The printed number of a source, starting at 1.
 * Returns 0 when the id is unknown, which lets Cite hide a broken mark.
 */
export function sourceNumber(id: string) {
  return sources.findIndex((source) => source.id === id) + 1
}
