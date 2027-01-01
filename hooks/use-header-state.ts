/**
 * Header state: whether the page has scrolled, and whether the mobile menu is open.
 * The menu closes on navigation so a tap does not leave it hanging over the next page.
 */

"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

/**
 * Path, menu, and scrolled flag for the floating header.
 * `isActive` marks the current page, treating Home as an exact match.
 */
export function useHeaderState() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, "")))

  return { pathname, open, setOpen, scrolled, isActive }
}
