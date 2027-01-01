/**
 * Facts listed under the campus sketch.
 * The sketch itself is a drawing, not a map, so these are the only claims the page makes.
 */

/** One sourced statement about where the hall sits. */
export type MapFact = { text: string; cite: string }

/** What the Map page can actually support from published sources. */
export const mapFacts: MapFact[] = [
  { text: "The hall is on the southern part of the Legon campus.", cite: "cloth" },
  { text: "It sits off the road to the Noguchi Memorial Institute for Medical Research.", cite: "cloth" },
  {
    text: "It's one of four newer halls built together. The others are named after Hilla Limann, Alexander Kwapong and Elizabeth Frances Sey.",
    cite: "gna",
  },
]
