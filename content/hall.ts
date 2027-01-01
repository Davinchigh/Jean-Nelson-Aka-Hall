/**
 * Timeline entries for the hall history page.
 * Each item cites a published source; the opening-date caveat stays on the page as a callout.
 */

/** One dated event on the hall timeline. */
export type TimelineItem = { when: string; what: string; cite: string }

/** Key dates, in order. */
export const timeline: TimelineItem[] = [
  { when: "8 July 2011", what: "Then Vice-Chancellor Prof. Ernest Aryeetey inaugurates the hall.", cite: "cloth" },
  { when: "2011/12", what: "The first students move in.", cite: "cloth" },
  { when: "10 October 2014", what: "The hall cloth is launched during Hall Week.", cite: "cloth" },
  { when: "August 2016", what: "The local MP donates 50 ceiling fans to the hall.", cite: "fans" },
  { when: "July 2024", what: "The Rose Aka Conference Room opens, followed by a memorial lecture.", cite: "rose" },
]
