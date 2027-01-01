/**
 * Main navigation for the header, the mobile menu, and the footer.
 * Home is first so the footer can list every page; the desktop header skips it because the logo already goes home.
 */

/** One link in the site navigation. */
export type NavItem = { href: string; label: string }

/** Primary pages, in the order they appear in the menus. */
export const nav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/#walk", label: "Walk through" },
  { href: "/hall/", label: "The hall" },
  { href: "/life/", label: "Life" },
  { href: "/rooms/", label: "Rooms" },
  { href: "/map/", label: "Map" },
  { href: "/memories/", label: "Memories" },
  { href: "/faq/", label: "FAQ" },
]

/** Extra footer links that are not in the main menu. */
export const footerExtraNav: NavItem[] = [
  { href: "/sources/", label: "Sources and credits" },
  { href: "/privacy/", label: "Privacy" },
]
