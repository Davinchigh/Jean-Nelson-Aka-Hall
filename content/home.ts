/**
 * Copy and lists for the quieter sections of the home page, below the cinema.
 * The cinema itself (hero, plan, scroll walk, finale) lives in content/cinema.ts.
 */

/** One figure in the "hall in numbers" strip. */
export type HomeFact = { k: string; v: string; cite: string }

/** One row in the "Start here" index. */
export type HomeIndexItem = { n: string; href: string; title: string; body: string }

/** Cited numbers shown under the cinema walk. */
export const homeFacts: HomeFact[] = [
  { k: "1,700", v: "residents, give or take", cite: "cloth" },
  { k: "430", v: "self-contained rooms", cite: "cloth" },
  { k: "2011", v: "inaugurated, first residents in 2011/12", cite: "cloth" },
  { k: "Royals", v: "what residents are called", cite: "halls" },
]

/** Links from the home page into the rest of the guide. */
export const homeIndex: HomeIndexItem[] = [
  { n: "01", href: "/rooms/", title: "Getting a room", body: "How on-campus beds work at UG, where to apply, and how to avoid anyone selling fake beds." },
  { n: "02", href: "/life/", title: "Life in hall", body: "The Royals, Hall Week, basketball, the hall cloth and the small things that make it home." },
  { n: "03", href: "/hall/", title: "The story", body: "The alumnus behind the name, and how the hall became one of Legon's four newer halls." },
  { n: "04", href: "/map/", title: "Finding it", body: "Where the hall sits on the southern side of campus, off the road toward Noguchi." },
  { n: "05", href: "/faq/", title: "Questions", body: "Short answers for freshers, parents and anyone visiting for the first time." },
]
