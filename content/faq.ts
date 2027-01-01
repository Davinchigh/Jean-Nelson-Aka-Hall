/**
 * FAQ questions and answers.
 * Answers are stored as parts so citations and internal links stay data, not JSX in the page.
 */

/** One piece of an FAQ answer: plain text, a citation, or an internal link. */
export type FaqPart =
  | { type: "text"; value: string }
  | { type: "cite"; id: string }
  | { type: "link"; href: string; label: string }

/** One question and its answer parts. */
export type FaqItem = { q: string; a: FaqPart[] }

/** Questions in the order they appear on the FAQ page. */
export const faqs: FaqItem[] = [
  {
    q: "Is this the official hall website?",
    a: [
      {
        type: "text",
        value:
          "No. It's an unofficial site made by a former resident. It isn't run by the University of Ghana or the hall administration. For anything official, go to the University's own website.",
      },
    ],
  },
  {
    q: "Can I apply for a room here?",
    a: [
      { type: "text", value: "No. Applications only happen on the University's own systems. Our " },
      { type: "link", href: "/rooms/", label: "rooms page" },
      { type: "text", value: " explains the process and links to the official portal." },
    ],
  },
  {
    q: "Someone is offering to sell me a bed. Should I pay?",
    a: [
      {
        type: "text",
        value: "No. The University says no student or parent should pay anyone for a bed, and both sides can be sanctioned.",
      },
      { type: "cite", id: "alloc" },
    ],
  },
  {
    q: "How do you spell the name?",
    a: [
      { type: "text", value: "Jean Nelson Aka Hall. People often shorten it to Jean Nelson Hall." },
      { type: "cite", id: "cloth" },
    ],
  },
  {
    q: "What's the motto?",
    a: [
      { type: "text", value: "Lux in Tenebris, which means Light in Darkness." },
      { type: "cite", id: "cloth" },
    ],
  },
  {
    q: "Is it a mixed hall?",
    a: [
      { type: "text", value: "Yes. It houses undergraduates, postgraduates and international students." },
      { type: "cite", id: "cloth" },
    ],
  },
  {
    q: "How many people share a room?",
    a: [
      { type: "text", value: "Reports on the four newer halls say four students share a room." },
      { type: "cite", id: "graphic2013" },
      { type: "text", value: " Check with the University for current arrangements, especially for postgraduates." },
    ],
  },
  {
    q: "Are these the hall's official colours?",
    a: [
      {
        type: "text",
        value:
          "No. The purple-blue night and lamplight gold are this site's own design, inspired by the motto. We couldn't confirm the hall's official colours.",
      },
    ],
  },
  {
    q: "Why are there no photos of the hall?",
    a: [
      {
        type: "text",
        value:
          "We only use photos we have permission to use, and we don't want to pass off other buildings as this one. If you took photos of the hall yourself and are happy to share them, see the Memories page.",
      },
    ],
  },
  {
    q: "I found a mistake. What do I do?",
    a: [
      { type: "text", value: "Please tell us using the details on the " },
      { type: "link", href: "/memories/", label: "memories page" },
      { type: "text", value: ". Every fact on this site links to where it came from, so you can check it too." },
    ],
  },
]
