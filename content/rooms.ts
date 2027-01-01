/**
 * The fresher room-allocation steps shown on the Rooms page.
 * Each step currently cites the same Graphic Online notice.
 */

/** One numbered step in the allocation process. */
export type RoomStep = { title: string; body: string }

/** How on-campus beds were allocated to freshers in 2025/26. */
export const roomSteps: RoomStep[] = [
  {
    title: "Complete your academic registration",
    body: "The University asks freshers to finish academic registration first. Check the fees you must pay before you can register.",
  },
  {
    title: "Opt in on the official portal",
    body: "For the 2025/26 intake, Level 100 students who wanted a bed had to opt in on the STS portal before a deadline.",
  },
  {
    title: "Wait for the allocation",
    body: "UG allocated available beds to freshers through an open, random draw under its \"In-Out-Out-Out\" residence policy.",
  },
  {
    title: "Have a plan B",
    body: "Accommodation is not guaranteed with admission. If you don't get a bed, you'll need to arrange your own place to stay.",
  },
]
