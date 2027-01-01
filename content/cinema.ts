/**
 * Data for the cinematic home page: hero figures, aerial-plan pins, and the five scroll-walk stops.
 * Pictures are AI-enhanced renders of the 3D reconstruction. They are visualisations, not photographs.
 */

/** Pixel size of the room plate used by the laptop finale. */
export const PLATE_W = 2752
export const PLATE_H = 1536

/**
 * Laptop screen corners in the room plate (plate pixels): top-left, top-right, bottom-right, bottom-left.
 * The finale maps the live hero onto this quad.
 */
export const LAPTOP_SCREEN: [number, number][] = [
  [194, 1118],
  [484, 1034],
  [508, 1218],
  [222, 1330],
]

/** One figure under the hero headline. */
export type HeroStat = { value: string; label: string }

/** The three figures on the hero. */
export const heroStats: HeroStat[] = [
  { value: "430", label: "self-contained rooms" },
  { value: "~1,700", label: "residents" },
  { value: "4", label: "storeys round a courtyard" },
]

/** One numbered pin on the aerial plan. */
export type PlanPin = {
  n: number
  x: number
  y: number
  title: string
  body: string
  resident?: boolean
}

/** Pins on the aerial plate. Positions are percentages of the image. */
export const planPins: PlanPin[] = [
  { n: 1, x: 59.2, y: 48.5, title: "Entrance and porters' lodge", body: "The gabled tower on the long side, facing the car park and the taxi rank." },
  { n: 2, x: 61.5, y: 42, title: "Mart, upstairs", body: "Climb the entrance stairs and it is the first thing you meet. A spacious one.", resident: true },
  { n: 3, x: 33.5, y: 56, title: "Basketball court", body: "One of the two courts in the courtyard, ringed by tiled walks.", resident: true },
  { n: 4, x: 44.5, y: 46.5, title: "The round garden", body: "A round flower bed at the centre of the courtyard, where the paths meet." },
  { n: 5, x: 53, y: 37.5, title: "Tennis court", body: "The court with the net, at the other end of the courtyard.", resident: true },
  { n: 6, x: 12, y: 55.5, title: "Restaurant, shops and laundry", body: "From the entrance turn left down the hallway; the restaurant is at the far corner, with small shops along the way.", resident: true },
  { n: 7, x: 69, y: 27, title: "The second mart", body: "At the opposite far end of the hall.", resident: true },
  { n: 8, x: 87, y: 68, title: "Elizabeth Sey Hall", body: "The next diaspora hall, built to the same plan, across the car park." },
]

/** One stop on the home-page scroll walk. */
export type CinemaStop = {
  img: string
  k: string
  title: string
  body: string
  pos: string
}

/** The five places on the home-page scroll walk, with the plate file and crop for each. */
export const cinemaStops: CinemaStop[] = [
  { img: "entrance", k: "Arrival", title: "Under the trees, through the tall arched door.", body: "Taxis wait in the car park. Inside, the porters' lodge, and the stairs up to the mart.", pos: "50% 70%" },
  { img: "courtyard", k: "The courtyard", title: "Two courts, a round garden and laundry in the sun.", body: "Every room looks onto green: the courtyard on one side, the bush and the next hall on the other.", pos: "50% 60%" },
  { img: "room", k: "Your room", title: "Four to a room, yellow bunks, blue curtains.", body: "Self-contained rooms with louvre windows, wall shelves and a desk by the window.", pos: "50% 55%" },
  { img: "reading", k: "The reading room", title: "Quiet rows of carrels, and room to think.", body: "Long rows of desks with dividers, louvre windows on both sides and fans overhead.", pos: "50% 55%" },
  { img: "mart", k: "The mart", title: "Cold drinks, bread and noodles, a few steps away.", body: "One mart at the top of the entrance stairs and another at the far end; a restaurant, a salon and foodstuff shops downstairs.", pos: "50% 60%" },
]
