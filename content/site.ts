/**
 * Site identity and the values Ben still needs to fill in.
 * Any value still wrapped in [SQUARE BRACKETS] is shown on the site as a visible placeholder.
 */

/** Public name, maker, and the contact details that are still placeholders. */
export const site = {
  name: "Jean Nelson Aka Hall",
  short: "Jean Nelson Hall",
  url: "[SITE URL]",
  maker: "Benedict Frimpong Boateng",
  // Digits only with country code, for example 233XXXXXXXXX. Left as a placeholder until Ben says which number to publish.
  whatsapp: "[WHATSAPP NUMBER]",
  email: "[CONTACT EMAIL]",
  hallOfficePhone: "[HALL OFFICE PHONE]",
  portersPhone: "[PORTERS' LODGE PHONE]",
  hallMaster: "[CURRENT HALL MASTER]",
  seniorTutor: "[CURRENT SENIOR TUTOR]",
  hallWeekDates: "[HALL WEEK DATES]",
  fees: "GH₵ 3,500 a semester for local undergraduates and GH₵ 7,000 for local graduate students (2025/26)",
  benMemory: "[BEN'S MEMORY]",
  benYears: "[BEN'S YEARS IN HALL]",
} as const

/** Shown in the footer and on the walk-through so visitors know this is not an official hall site. */
export const disclaimer =
  "An unofficial site made by a former resident. Not affiliated with the University of Ghana or the hall administration."
