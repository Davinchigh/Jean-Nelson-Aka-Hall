/**
 * Header state: whether the page has scrolled, and whether the mobile menu is open.
 * The menu closes on navigation so a tap does not leave it hanging over the next page.
 */

"use client"

import { usePathname } from "next/navigation"
import { useState, useSyncExternalStore } from "react"

/** Subscribe to window scroll. */
function subscribeScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true })
  return () => window.removeEventListener("scroll", onStoreChange)
}

/** True once the page has moved more than a few pixels. */
function getScrolledSnapshot() {
  return window.scrollY > 24
}

/** Server render starts unscrolled, matching the first paint at the top of the page. */
function getServerScrolledSnapshot() {
  return false
}

/**
 * Path, menu, and scrolled flag for the floating header.
 * `isActive` marks the current page, treating Home as an exact match.
 */
export function useHeaderState() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [menuPath, setMenuPath] = useState(pathname)
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolledSnapshot, getServerScrolledSnapshot)

  // Close the mobile menu when the route changes, without an extra effect pass.
  if (pathname !== menuPath) {
    setMenuPath(pathname)
    setOpen(false)
  }

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, "")))

  return { pathname, open, setOpen, scrolled, isActive }
}
