/**
 * Traditions and facilities shown on the Life page.
 * Facilities keep their citation ids so the page can render the same numbered links as before.
 */

/** One tradition card. */
export type Tradition = { title: string; body: string; cite: string; cite2?: string }

/** One facility figure on the dark band. */
export type Facility = { value: string; label: string; cites: string[] }

/** Hall traditions, sourced where a published page exists. */
export const traditions: Tradition[] = [
  {
    title: "We're the Royals",
    body: "Residents of Jean Nelson Aka Hall are called Royals, and see themselves as leaders in campus social life.",
    cite: "halls",
  },
  {
    title: "Basketball",
    body: "The hall is known for its basketball team. If you play, you'll find people to play with.",
    cite: "halls",
  },
  {
    title: "Hall Week",
    body: "The hall celebrates Hall Week. The hall cloth was launched during Hall Week in October 2014.",
    cite: "cloth",
  },
  {
    title: "The hall cloth",
    body: "The hall has its own cloth, approved by the University. It was the first of the four new halls to have both its logo and hall cloth approved.",
    cite: "cloth",
  },
  {
    title: "The JCR",
    body: "The Junior Common Room (JCR) is the students' own body. It has driven real improvements, like putting ceiling fans in all rooms and opening the Rose Aka Conference Room in 2024.",
    cite: "cloth",
    cite2: "rose",
  },
]

/** Facilities listed on the dark band. */
export const facilities: Facility[] = [
  { value: "430", label: "self-contained rooms", cites: ["cloth"] },
  { value: "Fans", label: "ceiling fans in the rooms, installed by the JCR, with more donated in 2016", cites: ["cloth", "fans"] },
  { value: "~100", label: "seats in the Rose Aka Conference Room, air-conditioned, with a 65-inch screen", cites: ["rose"] },
  { value: "Green", label: "rainwater harvesting and biogas, built into the four new halls", cites: ["graphic2013"] },
]
